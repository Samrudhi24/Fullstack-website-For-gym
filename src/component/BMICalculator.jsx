import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BMICalculator = () => {
  const[height,setHeight]=useState("");   // entering height and weight gender and bmi of customer;
  const[weight,setWeight]=useState("");
  const[gender,setGender]=useState("");
  const[bmi,setBmi]=useState("");
  const calculateBMI=(e)=>{
    e.preventDefault();    //after form submit set default value;
    if(!height || !weight || !gender){
      toast.error("please enter valid height ,weight and gender.");
      return;

    }
    const heightInMeters=height/100;
    const bmiValue=(weight/(heightInMeters*heightInMeters)).toFixed(2);
    setBmi(bmiValue);
    if(bmiValue < 18.5){  //if user weight < 18.5;
      toast.warning("You Are Undeweight, Please Consider The Advice Of Healthcare Specialist.");
    }
    else if(bmiValue >=18.5 && bmiValue <24.9){   //if user weight >=18.5 && <24.9;
      toast.success("You Have Perfect Weight, keep Maintaining Your LifeStyle .");
    }
    else if(bmiValue >=25 && bmiValue <29.9){   //if user weight >= 25 && 29.9;
      toast.warning("You Are Over Weight, Please Consider The Advice Of Healthcare  Specialist.");
    }
    else{
      toast.error("You Are In obesse Range, Please Recommanded Advice Of Healthcare Specialist");
    }
  };
  
  return (
    <section className="bmi">
      <h1>BMI CALCULATOR</h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={calculateBMI}> 
            <div>
              <label>Height (cm)</label>
              <input type="Number"value={height}
              onChange={(e)=>setHeight(e.target.value)}
              required
              />
            </div>
            <div>
              <label>Weight (kg)</label>
              <input type="Number"
              value={weight}
              onChange={(e)=>setWeight(e.target.value)}
              required
              /> 
            </div>
            <div>
              <label>Gender</label>
              <select value={gender}
              onChange={(e)=>setGender(e.target.value)}
              >
                <option value=""  >Select Gender</option>
                <option value="Maile" >Male</option>
                <option value="Femail">Female</option>
                <option value="Other" >Others</option>
              </select>
             
            </div>
            <button type="submit"  font-family="Times New Roman" color="#DAD2FF" background="#F7A8C4" >CalculateBMI</button>
          </form>
        </div>
        <div className="wrapper">
        <img src="/bmi.jpg" alt="BMI Image" />
        </div>
      </div>
      
    </section>
  )

};

export default BMICalculator
