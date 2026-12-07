create table main.Option_Courses
(
    dept     TEXT,
    number   INTEGER,
    optionID INTEGER,
    reqID    INTEGER,
    primary key (optionID, dept, number),
    foreign key (dept, number) references main.Classes (dept, number)
);

