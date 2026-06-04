import React from "react";

export default function UserForm() {
    const handleSubmit = async (event) => {
        event.preventDefault();

        const formObject = Object.fromEntries(new FormData(event.target));

        // password validation

        delete formObject.password_confirmation;

        try {
            const baseUrl = "http://127.0.0.1:3000/api/users";
            const user = await fetch(baseUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formObject),
            });

            console.log(await user.json());
        } catch (error) {
            alert(error);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        console.log(`${name} - ${value}`);
    };

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username: </label>
                    <input type="text" id="username" name="username" required />
                </div>
                <div>
                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div>
                    <label htmlFor="password">Password: </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password_confirmation">
                        Confirm Password:
                    </label>
                    <input
                        type="password"
                        id="password_confirmation"
                        name="password_confirmation"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="first_name">First Name: </label>
                    <input type="text" id="first_name" name="first_name" />
                </div>
                <div>
                    <label htmlFor="last_name">Last Name: </label>
                    <input type="text" id="last_name" name="last_name" />
                </div>
                <div>
                    <label htmlFor="date_of_birth">Birthday: </label>
                    <input
                        type="date"
                        id="date_of_birth"
                        name="date_of_birth"
                    />
                </div>
                <div>
                    <label htmlFor="address">Address: </label>
                    <input type="text" id="address" name="address" />
                </div>
                <div>
                    <label htmlFor="contact">Contact Number: </label>
                    <input type="text" id="contact" name="contact" required />
                </div>
                <div>
                    <button type="submit">Save</button>
                    <button>Cancel</button>
                </div>
            </form>
        </div>
    );
}
