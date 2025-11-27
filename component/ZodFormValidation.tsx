import {
  Controller,
  useFieldArray,
  useForm,
  type SubmitHandler,
} from "react-hook-form";
// import type { FormData } from "./types";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import type { FormData } from "./zodValidation/types";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  firstName: z.string().min(1, "z FirstName is required "),
  lastName: z.string().min(1, "FirstName is required "),
  email: z.string().email("Enter the valid Email"),
  age: z.number().min(18, "you must be valid 18 year"),
  gender: z.enum(["male", "female", "others"], {
    message: "Gender is Required ",
  }),
  address: z.object({
    city: z.string().min(1, "city is Required"),
    state: z.string().min(1, "state is Required"),
  }),
  hobbies: z.array(
    z.object({
      name: z
        .string()
        .min(1, "Hobby name is required")
        .min(1, "atleast one hobby is required "),
    })
  ),
  startDate: z.date(),
  subscribe: z.boolean(),
  referral: z.string().default(""),
});

type FormData = z.infer<typeof formSchema>;

const ZodFormValidation: React.FC = () => {
  const {
    register,
    formState: { errors, isSubmitting },
    control,
    getValues,
    handleSubmit,
  } = useForm<FormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 18,
      gender: undefined,
      address: { city: "", state: "" },
      hobbies: [{ name: "" }],
      startDate: new Date(),
      subscribe: false,
      referral: "",
    },

    resolver: zodResolver(formSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "hobbies",
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    console.log("testData", data);
  };
  return (
    <div className="flex justify-center items-center mx-auto ">
      <form className=" border p-5 my-3" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>First Name</label>
          <input
            {...register("firstName")}
            placeholder="First Name"
            className=" border"
            type="text"
          />
          {errors.firstName && (
            <p className="text-red-400">{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <label>Last Name</label>
          lastName
          <input
            placeholder="Last Name"
            className=" border"
            {...register("lastName", {
              required: "last Name is Required",
            })}
          />
          {errors.lastName && (
            <p className="text-red-400">{errors.lastName.message}</p>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            placeholder="Email"
            className=" border"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label>Age</label>
          <input
            type="number"
            placeholder="Age"
            className=" border"
            {...register("age", { valueAsNumber: true })}
          />
          {errors.age && <p className="text-red-400">{errors.age.message}</p>}
        </div>

        <div>
          <label>Gender</label>
          <select className=" border" {...register("gender")}>
            <option value="">Select...</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && (
            <p className="text-red-400">{errors.gender.message}</p>
          )}
        </div>

        <div>
          <label>Address</label>
          <input
            placeholder="City"
            className=" border"
            {...register("address.city")}
          />
          {errors.address?.city && (
            <p className="text-red-400">{errors.address.city.message}</p>
          )}
          <input
            placeholder="State"
            className=" border"
            {...register("address.state")}
          />
          {errors.address?.state && (
            <p className="text-red-400">{errors.address.state.message}</p>
          )}
        </div>

        <div>
          <label>Start Date</label>
          <Controller
            control={control}
            name="startdate"
            render={({ field }) => (
              <DatePicker
                placeholder="Select Date"
                onChange={(date: Date | null) => field.onChange(date)}
                selected={field.value}
              />
            )}
          />
          {/* {errors.startdate && (
            <p className="text-red-400">{errors.startdate.message}</p>
          )} */}
        </div>

        <div>
          <label>Hobbies</label>
          {fields.map((hobby, index) => (
            <div key={hobby.id}>
              <input
                placeholder="Hobby Name"
                className=" border"
                {...register(`hobbies.${index}.name`)}
              />
              {errors.hobbies?.[index]?.name && (
                <p className="text-red-400">
                  {errors.hobbies[index]?.name.message}
                </p>
              )}

              {fields.length > 1 && (
                <button type="button" onClick={() => remove(index)}>
                  Remove Hobby
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => append({ name: "" })}>
            Add Hoobby
          </button>
        </div>

        <div>
          <label htmlFor="sub">Subscribe to Newsletter</label>
          <input
            type="checkbox"
            id="sub"
            className=" border"
            {...register("subscribe")}
          />
        </div>

        {getValues("subscribe") && (
          <div>
            <label>Referral Source</label>
            <input
              placeholder="How did you hear about us?"
              className=" border"
              {...register("referral")}
            />
            {errors.referral && (
              <p className="text-red-400">{errors.referral.message}</p>
            )}
          </div>
        )}

        <button type="submit" className=" border" disabled={isSubmitting}>
          {isSubmitting ? "isSubmitting " : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default ZodFormValidation;
