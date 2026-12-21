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
	('CSCI', 110), ('ARTS', 288), ('DATA', 160), ('CSCI', 111), ('CSCI', 210), ('CSCI', 220), ('CSCI', 250), ('CSCI', 330), ('CSCI', 456), ('CSCI', 498), 
	('CSCI', 499), ('CSCI', 360), ('CSCI', 340), ('CSCI', 470), ('CSCI', 417), ('CSCI', 310), ('PHIL', 286), ('MATH', 210), ('MATH', 290), ('MATH', 300), 
	('MATH', 180), ('MATH', 181), ('MATH', 280), ('MATH', 301), ('DATA', 260), ('PHIL', 240), ('PHYS', 111), ('PHYS', 112), ('PHYS', 121), ('PHYS', 122), 
	('CHEM', 110), ('CHEM', 120), ('CHEM', 231), ('CHEM', 250), ('CHEM', 251), ('CHEM', 330), ('CHEM', 340), ('CHEM', 341), ('CHEM', 420), ('CHEM', 493), 
	('JAPN', 101), ('JAPN', 102), ('JAPN', 201), ('JAPN', 202), ('JAPN', 301), ('JAPN', 305), ('ARTH', 368), ('ASIA', 310), ('ASIA', 320), ('ASIA', 330), 
	('CONN', 347), ('HIST', 248), ('PG', 371), ('REL', 233), ('REL', 300), ('REL', 328), ('SOAN', 304), ('ARTH', 278), ('ARTH', 370), ('ARTH', 371), 
	('CONN', 205), ('HIST', 349), ('HUM', 330), ('PG', 323), ('REL', 332), ('SOAN', 205);

INSERT INTO Students (email, studentID, password, major, firstName, lastName) VALUES
    ('Katniss@pugetsound.edu', 3, 'password1', 'Japanese Language & Culture', 'Katniss', 'Everdeen'),
    ('Peeta@pugetsound.edu', 2, 'password2', 'Computer Science', 'Peeta', 'Mellark'),
    ('Haymich@pugetsound.edu', 1, 'password3', 'Computer Science', 'Haymich', 'Abernathy'); 

INSERT INTO Requirements (program, dept, number, elective, reqID) VALUES
	('Computer Science', 'CSCI', 110, 0, 1), ('Computer Science', 'ARTS', 288, 0, 1), ('Computer Science', 'DATA', 160, 0, 1), 
	('Computer Science', 'CSCI', 111, 0, 2), ('Computer Science', 'CSCI', 210, 0, 3), ('Computer Science', 'CSCI', 220, 0, 4), 
	('Computer Science', 'CSCI', 250, 0, 5), ('Computer Science', 'CSCI', 330, 0, 6), ('Computer Science', 'CSCI', 456, 0, 7), 
	('Computer Science', 'CSCI', 498, 0, 8), ('Computer Science', 'CSCI', 499, 0, 9), ('Computer Science', 'CSCI', 360, 1, 10), 
	('Computer Science', 'CSCI', 340, 1, 10), ('Computer Science', 'CSCI', 470, 1, 10), ('Computer Science', 'CSCI', 417, 1, 10), 
	('Computer Science', 'CSCI', 310, 1, 10), ('Computer Science', 'PHIL', 286, 0, 11), ('Computer Science', 'MATH', 210, 0, 12), 
	('Computer Science', 'MATH', 290, 0, 12), ('Computer Science', 'MATH', 300, 0, 12), ('Computer Science', 'MATH', 180, 0, 13), 
	('Computer Science', 'MATH', 290, 0, 13), ('Computer Science', 'MATH', 181, 0, 13), ('Computer Science', 'MATH', 300, 0, 13), 
	('Computer Science', 'MATH', 280, 0, 13), ('Computer Science', 'MATH', 301, 0, 13), ('Computer Science', 'DATA', 260, 0, 13), 
	('Computer Science', 'PHIL', 240, 0, 13), ('Chemistry (BS)', 'PHYS', 111, 0, 14), ('Chemistry (BS)', 'PHYS', 112, 0, 14), 
	('Chemistry (BS)', 'PHYS', 121, 0, 14), ('Chemistry (BS)', 'PHYS', 122, 0, 14), ('Chemistry (BS)', 'MATH', 180, 0, 15), 
	('Chemistry (BS)', 'MATH', 181, 0, 16), ('Chemistry (BS)', 'CHEM', 110, 0, 17), ('Chemistry (BS)', 'CHEM', 120, 0, 18), 
	('Chemistry (BS)', 'CHEM', 231, 0, 19), ('Chemistry (BS)', 'CHEM', 250, 0, 20), ('Chemistry (BS)', 'CHEM', 251, 0, 21), 
	('Chemistry (BS)', 'CHEM', 330, 0, 22), ('Chemistry (BS)', 'CHEM', 340, 0, 23), ('Chemistry (BS)', 'CHEM', 341, 0, 24), 
	('Chemistry (BS)', 'CHEM', 420, 0, 25), ('Chemistry (BS)', 'CHEM', 493, 0, 26), ('Japanese Language & Culture', 'JAPN', 101, 0, 27), 
	('Japanese Language & Culture', 'JAPN', 102, 0, 28), ('Japanese Language & Culture', 'JAPN', 201, 0, 29), ('Japanese Language & Culture', 'JAPN', 202, 0, 30), 
	('Japanese Language & Culture', 'JAPN', 301, 0, 31), ('Japanese Language & Culture', 'JAPN', 305, 0, 32), ('Japanese Language & Culture', 'ARTH', 368, 0, 33), 
	('Japanese Language & Culture', 'ASIA', 310, 0, 33), ('Japanese Language & Culture', 'ASIA', 320, 0, 33), ('Japanese Language & Culture', 'ASIA', 330, 0, 33), 
	('Japanese Language & Culture', 'CONN', 347, 0, 33), ('Japanese Language & Culture', 'HIST', 248, 0, 33), ('Japanese Language & Culture', 'PG', 371, 0, 33), 
	('Japanese Language & Culture', 'REL', 233, 0, 33), ('Japanese Language & Culture', 'REL', 300, 0, 33), ('Japanese Language & Culture', 'REL', 328, 0, 33), 
	('Japanese Language & Culture', 'SOAN', 304, 0, 33), ('Japanese Language & Culture', 'ARTH', 278, 0, 34), ('Japanese Language & Culture', 'ARTH', 370, 0, 34), 
	('Japanese Language & Culture', 'ARTH', 371, 0, 34), ('Japanese Language & Culture', 'CONN', 205, 0, 34), ('Japanese Language & Culture', 'HIST', 349, 0, 34), 
	('Japanese Language & Culture', 'HUM', 330, 0, 34), ('Japanese Language & Culture', 'PG', 323, 0, 34), ('Japanese Language & Culture', 'REL', 332, 0, 34), 
	('Japanese Language & Culture', 'SOAN', 205, 0, 34);

INSERT INTO Option_Courses (dept, number, optionID, reqID) VALUES
	('CSCI', 110, 1, 1), ('ARTS', 288, 2, 1), ('DATA', 160, 3, 1), 
	('MATH', 210, 4, 12), ('MATH', 290, 5, 12), ('MATH', 300, 5, 12), 
	('PHYS', 111, 14, 14), ('PHYS', 112, 14, 14), ('PHYS', 121, 15, 14), 
	('PHYS', 122, 15, 14);

INSERT INTO Taken (studentID, number, dept) VALUES
	(1, 110, 'CHEM'), (1, 120, 'CHEM'), (1, 111, 'PHYS'), 
	(1, 180, 'MATH'), (1, 181, 'MATH'), (2, 110, 'CSCI'), 
	(2, 111, 'CSCI'), (2, 210, 'CSCI'), (2, 220, 'CSCI'), 
	(2, 286, 'PHIL'), (2, 290, 'MATH'), (2, 300, 'MATH'), 
	(3, 101, 'JAPN'), (3, 102, 'JAPN'), (3, 201, 'JAPN'), 
	(3, 202, 'JAPN'), (3, 233, 'REL');