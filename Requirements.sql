create table main.Requirements
(
    program  TEXT,
    dept     TEXT,
    number   INTEGER,
    elective BOOLEAN,
    reqID    INTEGER,
    primary key (dept, number, reqID),
    foreign key (dept, number) references main.Classes (dept, number)
);

