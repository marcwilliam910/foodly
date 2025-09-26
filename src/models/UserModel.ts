import {model, Schema, Document, Model} from "mongoose";
import bycrpt from "bcrypt";

interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  phone: string;
  address: string;
  role: "admin" | "user" | "driver" | "vendor";
  profilePic?: string;
}

interface IUserMethods {
  comparePassword(password: string): Promise<boolean>;
}

type UserModelType = Model<IUser, {}, IUserMethods>;

const UserSchema = new Schema<IUser, UserModelType, IUserMethods>(
  {
    username: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    phone: String,
    address: String,
    role: {
      type: String,
      required: true,
      enum: ["admin", "user", "driver", "vendor"],
      default: "user",
    },
    profilePic: String,
  },
  {timestamps: true}
);

UserSchema.methods.comparePassword = async function (password: string) {
  return await bycrpt.compare(password, this.password);
};

UserSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bycrpt.hash(this.password, 10);
  }
  next();
});

const UserModel = model("User", UserSchema);
export default UserModel;
