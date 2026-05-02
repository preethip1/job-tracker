USE job_tracker;

INSERT INTO users (name, email, password)
VALUES ('Test User', 'test@example.com', 'hashedpassword');

INSERT INTO jobs (user_id, company, role, status)
VALUES (1, 'Google', 'Frontend Developer', 'applied');