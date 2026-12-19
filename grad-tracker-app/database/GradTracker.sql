drop table if exists Taken;
drop table if exists Option_Courses;
drop table if exists Requirements;
drop table if exists Students;
drop table if exists Classes;

PRAGMA foreign_keys = ON;

create table Classes
(
    number INTEGER not null,
    dept   TEXT    not null,
    primary key (number, dept)
);

create table Students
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


create table Requirements
(
    program  TEXT,
    dept     TEXT,
    number   INTEGER,
    elective BOOLEAN,
    reqID    INTEGER,
    primary key (dept, number, reqID),
    foreign key (dept, number) references Classes (dept, number)
);

create table Option_Courses
(
    dept     TEXT,
    number   INTEGER,
    optionID INTEGER,
    reqID    INTEGER,
    primary key (optionID, dept, number),
    foreign key (dept, number) references Classes (dept, number)
);

create table Taken
(
    studentID INTEGER not null
        references Students,
    number    INTEGER not null,
    dept      TEXT    not null,
    primary key (studentID, number, dept),
    foreign key (number, dept) references Classes
        on update cascade on delete cascade
);


/*************** Data *****************/

INSERT INTO Classes (dept, number) VALUES 
('CSCI', 110), ('CSCI', 111);

-- INSERT INTO Requirements (program, dept, number, elective, reqID) VALUES

--     ;


INSERT INTO Students (email, studentID, password, major, firstName, lastName) VALUES
    ('Katniss@pugetsound.edu', 1, 'password1', 'Japanese', 'Katniss', 'Everdeen'),
    ('Peeta@pugetsound.edu', 2, 'password2', 'Computer Science', 'Peeta', 'Mellark'),
    ('Haymich@pugetsound.edu', 3, 'password3', 'Computer Science', 'Haymich', 'Abernathy')
    ; 

-- INSERT INTO Taken (studentID, dept, number) VALUES

--     ;