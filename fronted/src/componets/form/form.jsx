import "./form.css";

function Form ()
{
    return (
        <div className="container">

            <form className="form-box">

                <h1>Form</h1>

                <input type="text" placeholder="Username:" />

                <input type="password" placeholder="Password" />

                <input type="Password" placeholder="Confirm Password" />


                <div className="CheckBox">
                    <input type="checkbox" />

                    I Agree Terms and Conditions

                </div>

                <button>Submit</button>

            </form>

        </div>
    );
}

export default Form;
