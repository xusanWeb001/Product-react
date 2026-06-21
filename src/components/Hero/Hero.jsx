import "./Hero.css";
import hero from "../../assets/amico.png";


function Hero() {

    return (

        <section className="hero">

            <div className="container">


                <div className="hero_inner">


                    <div className="hero_left">


                        <h1>

                            Work at the speed
                            of thought

                        </h1>



                        <p>

                            Tools, tutorials, design and innovation experts,
                            all in one place! The most intuitive way to imagine
                            your next user experience.

                        </p>



                        <div>

                            <a className="hero_btn1" href="#">
                                Get started
                            </a>


                            <a className="hero_btn2" href="#">
                                Watch the Video
                            </a>

                        </div>


                    </div>



                    <div className="hero_right">

                        <img src={hero} alt="hero" />

                    </div>



                </div>


            </div>

        </section>

    )

}



export default Hero;