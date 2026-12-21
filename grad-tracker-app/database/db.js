const fs = require("node:fs");
const sqlite3 = require("better-sqlite3");

class Database {
    //database object
    #db;

    /**
     * Creates a database
     * @constructor
     * @param {String} filename the database file
     * @param {String} schemaFile the schema for the database 
     */
    constructor(filename, schemaFile){
        this.#db = new sqlite3(filename);
        this.#db.pragma('foreign_keys = ON');
        if (schemaFile) {
            this.#db.exec(fs.readFileSync(schemaFile, 'utf-8'));
       }
    }

    /** 
     * Closes the database connection
     */
    close() {
        this.#db.close((err) => {
            if (err) {
                console.error("Database couldn't be closed: ", err);
            }
        });
    }


    getStudent(studentID){
        return this.#db.prepare(`
           SELECT firstName, lastName, major
           FROM Students
           WHERE studentID = ?
            `).get(studentID);
    }
	
	getTaken(studentID){
		return this.#db.prepare(`
			SELECT dept, number
			FROM Taken
			WHERE studentID = ?
			`).all(studentID);
	}
	
	getReqs(studentID){
		return this.#db.prepare(`
			SELECT dept, number
			FROM Students natural join Requirements
			WHERE Students.major = Requirements.program AND studentID = ?
			`).all(studentID);
	}
	
    checkLogin(email, password){
        return this.#db.prepare(`
            SELECT studentID
            FROM Students
            WHERE lower(email) = lower(?) AND password = ?
            `).get(email, password);
    }
}

module.exports = Database;