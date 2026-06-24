import { useState } from "react";
import api from "../services/api";

const CreateInstructor = () =>{
    const [form, setForm] = useState({
        name:"",
        email:"",
        password:"",
    });

    const [credentials, setCredentials] = useState<any>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{

        const handleChan
    }
}