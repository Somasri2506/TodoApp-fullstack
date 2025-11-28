create database todo2;
use todo2;
create table todolist(
id int auto_increment primary key,
task varchar(255) not null,
status varchar(255) not null
);