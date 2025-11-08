import { useState } from "react";

function SubmissionForm()
{
    let [firstname,setFirstName] = useState("");
    let [lastname,setLastName] = useState("");
    let [email,setEmail] = useState("");

    let [touched,setTouched] = useState({});

    let [validators,setValidators] = useState({
        firstname : {error : false,message:""},
        lastname : {error : false,message:""},
        email : {error : false,message:""}
    });


    function onSubmit(e){

        e.preventDefault();

        let validobj = {};

        if(!firstname){validobj["firstname"] = {error:true,message:"first name is required"}}
        else {validobj["firstname"] = {error:false,message:""}}

        if(!lastname)validobj["lastname"] = {error:true,message:"last name is required"}
        else validobj["lastname"] = {error:false,message:""}

        if(!email)validobj["email"] = {error:true,message:"email is required 7987"}
        else if(!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/))validobj["email"]={error:true,message:`email should be /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ format`}
        else validobj["email"] = {error:false,message:""}

        setValidators({...validators,...validobj});


    }

    return (
    <>
    <form action="" onSubmit={onSubmit}>
        <div className="">
            <div>
                <label htmlFor="">First Name</label>
                <input 
                    name="firstname"
                    type="text" 
                    className="border-2 rounded-xl bg-amber-200"
                    value={firstname}
                    onChange={(e)=>setFirstName(e.target.value)}
                    
                    
                />
                <div>
                    {
                        validators.firstname.error?<h1>firstname is required</h1>:""
                    }
                </div>
            </div>
            <br />
            <div>
                <label htmlFor="">Last Name</label>
                <input 
                    type="text" 
                    className="border-2 rounded-xl bg-amber-200"
                    value={lastname}
                    name="lastname"
                    onChange={(e)=>setLastName(e.target.value)}

                   
                />
                <div>
                    {
                        validators.lastname.error?<h1>lastname is required</h1>:""
                    }
                </div>
            </div>
            <br />
            <div>
                <label htmlFor="">Email</label>
                <input 
                    type="text" 
                    className="border-2 rounded-xl bg-amber-200"
                    value={email}
                    name="email"
                    onChange={(e)=>setEmail(e.target.value)}
                   
                />
                <div>
                    {
                       validators.email.error?<h1>{validators.email.message}</h1>:""
                    }
                </div>
            </div>
            <button type="submit">Submit</button>
        </div>
    </form>
    </>
    )
}

export default SubmissionForm;