import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const Person = sequelize.define("user", {
  first_name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [3, 12],
        msg: "first name must be between 3 to 12 characters",
      },
    },
    set(value) {
      this.setDataValue(
        "first_name",
        value.at(0).toUpperCase() + value.slice(1).toLowerCase(),
      );
    },
    get() {
      const firstName = this.getDataValue("first_name");
      return firstName.at(0).toUpperCase() + firstName.slice(1).toLowerCase();
    },
  },
  last_name: {
    type: DataTypes.STRING,
    validate: {
      len: {
        args: [3, 12],
        msg: "last name must be between 3 to 12 characters",
      },
    },
    set(value) {
      this.setDataValue(
        "last_name",
        value.at(0).toUpperCase() + value.slice(1).toLowerCase(),
      );
    },
  },
  fullname:{
    type : DataTypes.VIRTUAL,
    get(){
      return this.first_name+" "+this.last_name;
    }
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
      isEmail: {
        msg: "Must use email formate xyz@gmail.com",
      },
    },
    set(value) {
      this.setDataValue("email", value.toLowerCase());
    },
  },
  age: {
    type: DataTypes.INTEGER,
    validate: {
      min: 14,
      max: 100,
      // isEven(value) {
      //   if (parseInt(value) % 2 !== 0)
      //     throw new Error("age must be positive number");
      // },
    },
  },
});

// Person.sync()
