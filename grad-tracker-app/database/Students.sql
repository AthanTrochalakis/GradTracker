create table main.Students
(
    email     TEXT    not null,
    studentID INTEGER not null
        primary key,
    password  TEXT    not null,
    major     TEXT,
    firstName TEXT,
    lastName  TEXT,
    check (email LIKE '%@pugetsound.edu')
);

