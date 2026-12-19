create table main.Taken
(
    studentID INTEGER not null
        references main.Students,
    number    INTEGER not null,
    dept      TEXT    not null,
    primary key (studentID, number, dept),
    foreign key (number, dept) references main.Classes
        on update cascade on delete cascade
);

