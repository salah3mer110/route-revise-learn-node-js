import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const User = sequelize.define("user", {
  userName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: true,
      notEmpty: true,
      isAlphanumeric: true,
      len: {
        args: [3, 12],
        msg: "usernmae length must be between 3 and 12 characters",
      },
    },
    field: "username",
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
      notNull: true,
      notEmpty: true,
    },
    set(value) {
      this.setDataValue("email", value.toLowerCase());
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [4, 20],
        msg: "Password must be at least 4 characters and max 20 characters",
      },
      notEmpty: true,
      notNull: true,
    },
  },
  gender: {
    type: DataTypes.ENUM("female", "male"),
    defaultValue: "male",
  },
  birthDate: {
    type: DataTypes.DATEONLY,
    validate: {
      isDate: true,
    },
    field: "birth_date",
    set(value) {
      if (!value) {
        this.setDataValue("age", null);
        return;
      }
      const dobYear = new Date(value).getFullYear();
      const currYear = new Date().getFullYear();
      this.setDataValue("age", currYear - dobYear);
      this.setDataValue("birth_date", value);
    },
  },
  age: {
    type: DataTypes.INTEGER,
  },
});
