// npm run db:setup : makes the tables and, in an empty database, fills them with demo data.
// Running it again changes nothing. Needs the DB_* settings and DEMO_PASSWORD (for the three demo accounts).
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const demo = require("./demo-data.json");

const STATUSES = ["active", "pending", "rejected", "disabled", "filled", "closed", "onboarding", "applied", "interview_scheduled", "selected", "offer_accepted", "offer_declined", "shortlisted", "on_hold"];
const day = (n, hour = 9) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + n);
  d.setUTCHours(hour, (Math.abs(n) * 7) % 60, 0, 0);
  return n <= 0 && d > new Date() ? new Date() : d;
};
// The same name always gives the same 21 character id.
const id = (name) => crypto.createHash("sha256").update(name).digest("base64url").slice(0, 21);

async function main() {
  const local = ["localhost", "127.0.0.1"].includes(process.env.DB_HOST);
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true,
    timezone: "Z",
    ...(!local && { ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true } }),
  });
  const add = async (table, row) => (await db.query(`INSERT INTO \`${table}\` SET ?`, row))[0].insertId;

  try {
    await db.query(fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8"));
    const [[{ filled }]] = await db.query("SELECT COUNT(*) AS filled FROM status");
    if (filled) return console.log("Tables are ready. There is data already, so nothing was added.");
    if (!process.env.DEMO_PASSWORD) throw new Error("Set DEMO_PASSWORD, the password for the demo accounts.");

    await db.beginTransaction();
    const password_hash = bcrypt.hashSync(process.env.DEMO_PASSWORD, 10);
    await db.query("INSERT INTO status (status_id, status) VALUES ?", [STATUSES.map((s, i) => [i + 1, s])]);
    await db.query("INSERT INTO role (role_id, role) VALUES (2, 'admin'), (3, 'applicant'), (4, 'company')");
    await add("admin", { username: "demo-admin", password_hash, full_name: "Demo Admin" });
    await db.query("INSERT INTO skill (skill_name) VALUES ?", [demo.skills.map((s) => [s])]);
    await db.query("INSERT INTO soft_skill (skill_name) VALUES ?", [demo.soft_skills.map((s) => [s])]);

    const jobs = [];
    const posts = [];
    for (const [i, { login, jobs: companyJobs, posts: companyPosts, ...c }] of demo.companies.entries()) {
      const company_id = id(c.company_name);
      await add("company", { ...c, company_id, industry: c.industry.join(","), created_at: day(-90 + i * 9) });
      await add("account", { company_id, email: c.company_email, provider: "google-company", password_hash: login ? password_hash : null, status_id: 1, role_id: 4, created_at: day(-90 + i * 9) });

      for (const [j, job] of companyJobs.entries()) {
        const job_post_id = id(c.company_name + job.job_title);
        const created_at = day(-(2 + jobs.length * 3), 6 + j);
        await add("job_posts", {
          job_post_id, company_id, job_post_status_id: 1, ...job,
          job_categories: job.job_categories.join(","), courses_required: job.courses_required.join(","),
          job_responsibilities: job.job_responsibilities.join(","), technical_skills: job.technical_skills.join(","), soft_skills: job.soft_skills.join(","),
          street_name: c.barangay, city_municipality: c.city_municipality, barangay: c.barangay, postal_code: "1100", created_at, updated_at: created_at,
        });
        jobs.push({ job_post_id, company_id, job_title: job.job_title, company_name: c.company_name });
      }
      for (const post of companyPosts) {
        const post_id = id(post.title);
        await add("company_posts", { post_id, company_id, ...post, created_at: day(-(1 + posts.length * 4), 7) });
        posts.push(post_id);
      }
    }

    const people = [];
    for (const [i, { login, email, profile, ...u }] of demo.applicants.entries()) {
      const created_at = day(-60 + i * 8);
      const user_id = await add("user", { ...u, created_at });
      await add("account", { user_id, email, provider: "google-applicant", password_hash: login ? password_hash : null, status_id: 1, role_id: 3, created_at });
      await add("applicant_profile", { user_id, ...profile, skills: profile.skills.join(","), created_at });
      await add("qcu_db", { student_number: profile.student_number, email, first_name: u.first_name, last_name: u.last_name, course: profile.course, college: profile.college, gender: u.gender, birthdate: u.birthdate, phone_number: u.phone_number, expected_graduation_year: Number(profile.expected_graduation_year) });
      people.push(user_id);
    }

    for (const [i, { person, job, status, extra }] of demo.applications.entries()) {
      const { job_post_id, company_id, job_title, company_name } = jobs[job];
      const application_id = id(`application ${i}`);
      const applied = day(-(14 - i * 2), 5);
      const dates = {};
      if (extra === "interview") Object.assign(dates, { interview_date: day(4, 2), interview_type: "in-person", interview_notes: "Bring a printed copy of your resume." });
      if (extra === "offer") Object.assign(dates, { selected_date: day(-1), offer_deadline: day(7) });
      // people never see that they are shortlisted, only the company does
      const application_status_id = [13, 14].includes(status) ? 8 : status;
      await add("applications", { application_id, user_id: people[person], job_post_id, application_status_id, company_status_id: status, required_hours: 486, preferred_schedule: "Monday,Wednesday,Friday", applied_date: applied, last_update: applied, created_at: applied, updated_at: applied, ...dates });
      await add("notifications", { notification_id: id(`received ${i}`), company_id, type: "application_received", title: "New application", message: `${demo.applicants[person].first_name} applied for ${job_title}.`, application_id, job_post_id, created_at: applied, updated_at: applied });
      const news = { 9: ["interview_scheduled", "Interview scheduled", `${company_name} would like to meet you about ${job_title}.`], 10: ["offer_sent", "You got an offer", `${company_name} selected you for ${job_title}.`] }[status];
      if (news) await add("notifications", { notification_id: id(`news ${i}`), user_id: people[person], type: news[0], title: news[1], message: news[2], application_id, job_post_id, created_at: day(-1), updated_at: day(-1) });
    }

    const kinds = ["like", "interested", "supportive", "insightful"];
    for (const [i, post_id] of posts.entries())
      for (const [j, user_id] of people.slice(0, 1 + (i % people.length)).entries())
        await add("company_post_reactions", { post_id, user_id, reaction_type: kinds[(i + j) % kinds.length] });

    await add("saved_jobs", { saved_id: id("saved job"), user_id: people[0], job_post_id: jobs[4].job_post_id });
    await add("saved_companies", { saved_id: id("saved company"), user_id: people[0], company_id: jobs[4].company_id });
    await add("saved_posts", { saved_id: id("saved post"), user_id: people[0], post_id: posts[1] });

    await db.commit();
    console.log(`Tables are ready, with demo data: ${demo.companies.length} companies, ${jobs.length} jobs, ${people.length} applicants, ${posts.length} posts.`);
  } finally {
    await db.end();
  }
}

main().catch((e) => { console.error("Setup failed:", e.message); process.exitCode = 1; });
