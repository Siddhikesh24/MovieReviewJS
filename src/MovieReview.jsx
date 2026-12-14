import { useState, useRef } from "react";
import{ToastContainer, toast} from "react-toastify"
import emailjs from "@emailjs/browser"

function MovieReview(){
    const rName= useRef();

    const [name,setName] = useState("");
    const [rating,setRating] = useState("3");
    const [review,setReview] = useState("");
    const [sending,setSending] = useState(false);

    const hname = (event)=>{setName(event.target.value);}
    const hrating = (event)=>{setRating(event.target.value);}
    const hreview = (event)=>{setReview(event.target.value);}

    const check_and_mail = (event)=>{
        event.preventDefault();

        if(name ===""){
            toast.error("Enter Movie Name");
            rName.current.focus();
            return;
        }
        setSending(true);
        let data = {"name":name, "rating":rating, "reveiw":review}
        emailjs.send("EMAILJS_SERVICE_KEY","EMAILJS_TEMPLATE_KEY",data,"EMAILJS_KEY")
        .then(res=>{
            toast.success("Email sent");
            setSending(false);
            setName("")
            setRating("3");
            setReview("")
            rName.current.focus();

        }).catch(err=>{
            toast.error("Email not sent" + err);
            setSending(false);
        });
    }

    return(
        <>
            <div className="container">
                <h1>Movie Review</h1>
                <ToastContainer/>
                <form onSubmit={check_and_mail}>
                    <div className="form-control">
                        <label htmlFor="mname">Movie Name</label>
                        <input type="text" name="mname" id="mname" placeholder="Enter Movie Name" ref={rName} onChange={hname} value={name}/>
                    </div>
                    <div className="form-control">
                        <label htmlFor="rating">Select Rating</label>
                        <input type="radio" name="rating" id="1" value="1" checked={rating === "1"} onChange={hrating}/>1
                        <input type="radio" name="rating" id="2" value="2" checked={rating === "2"} onChange={hrating}/>2
                        <input type="radio" name="rating" id="3" value="3" checked={rating === "3"} onChange={hrating}/>3
                        <input type="radio" name="rating" id="4" value="4" checked={rating === "4"} onChange={hrating}/>4
                        <input type="radio" name="rating" id="5" value="5" checked={rating === "5"} onChange={hrating}/>5
                    </div>
                    <div className="form-control">
                        <label htmlFor="review">Movie Review</label>
                        <textarea name="review" id="review" placeholder="Enter Movie Review (optional)" onChange={hreview} value={review}></textarea>
                    </div> 
                    <div className="form-control">
                        <button type="submit" disabled={sending}>
                            {sending ? "Sending an email" : "Submit Movie Review"}
                        </button>
                    </div> 
                </form>
            </div>
            
        </>
    )
}export default MovieReview;
