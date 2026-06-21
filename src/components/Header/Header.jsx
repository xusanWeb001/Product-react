import "./Header.css";
import logo from "../../assets/logo.svg";
import { useState } from "react";


function Header() {


    const [dark, setDark] = useState(false);



    function mode() {

        setDark(!dark);

        document.body.classList.toggle("dark");


    }


    return (

        <header>


            <div className="container">


                <div className="header_inner">


                    <a className="header_logo">

                        <img src={logo} />

                        Product

                    </a>



                    <ul className="nav">

                        <li>Products</li>

                        <li>Customers</li>

                        <li>Pricing</li>

                        <li>Resources</li>

                    </ul>



                    <div className="actions">


                        <a className="login">

                            Sign In

                        </a>


                        <a className="signup">

                            Sign Up

                        </a>



                        <button onClick={mode}>

                            {dark ? "☀️" : "🌙"}

                        </button>


                    </div>



                </div>


            </div>


        </header>


    )

}


export default Header;