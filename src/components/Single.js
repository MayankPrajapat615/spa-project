import React from 'react';
import { Link } from 'react-router-dom';

class Single extends React.Component {

    render() {
        return (
            <React.Fragment>

                <section class="inner-page-banner" id="home">
                </section>

                <div class="breadcrumb-agile">
                    <ol class="breadcrumb mb-0">
                        <li class="breadcrumb-item">
                            <Link to='/'>Home</Link>
                        </li>
                        <li class="breadcrumb-item active" aria-current="page">Blog & Info</li>
                    </ol>
                </div>

                <section class="banner-bottom py-5">
                    <div class="container py-md-5">
                        <h3 class="heading text-center mb-3 mb-sm-5">Spa Experience</h3>
                        <div class="single-w3pvt-page mt-md-5 mt-4 px-lg-5">
                            <div class="content-sing-w3ls px-lg-5">
                                <img class="img-fluid" src="assets/images/ban3.jpg" alt="" />
                                <h4>The Ultimate Guide to Men's Wellness</h4>
                                <p>In today's busy world, taking a break is very important. A good men's spa is more than just a place to get a haircut. It is a quiet place where you can relax your mind and body. Our special treatments are made just for men's skin and health, making sure you feel fresh and energetic after every visit.</p>
                                <p class="mt-3">We offer deep massages that fix muscle pain and face treatments that clean your skin. Every service focuses on your comfort. We use top-quality natural products to give you a great grooming experience. You will see and feel the difference right away.</p>
                                <ul class="w3ls_social_list list-unstyled mt-4">
                                    <li class="lead">
                                        Catch On Social : </li>
                                    <li>
                                        <a href="#" class="w3pvt_facebook">
                                            <span class="fa fa-facebook-f"></span>
                                        </a>
                                    </li>
                                    <li class="mx-2">
                                        <a href="#" class="w3pvt_twitter">
                                            <span class="fa fa-twitter"></span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="w3pvt_dribble">
                                            <span class="fa fa-dribbble"></span>
                                        </a>
                                    </li>
                                    <li class="ml-2">
                                        <a href="#" class="w3pvt_google">
                                            <span class="fa fa-google-plus"></span>
                                        </a>
                                    </li>
                                </ul>

                            </div>
                            <div class="row my-lg-5 mt-3 mx-0">
                                <div class="col-lg-6 text-info pl-0">
                                    <p>Our spa is designed to be calm and peaceful. You can have a drink when you arrive, sit in our relaxing area, and let our experts take care of you. Enjoy the perfect mix of luxury, great grooming, and pure relaxation. We make sure every detail is perfect so you can leave your stress at the door.</p>
                                </div>
                                <div class="col-lg-6 mt-3 team-img">
                                    <div class="row">
                                        <div class="col-6">
                                            <img src="assets/images/s1.jpg" class="img-fluid" alt="user-image" />
                                        </div>
                                        <div class="col-6">
                                            <img src="assets/images/s2.jpg" class="img-fluid" alt="user-image" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="comment-sec-w3ls">
                                <h4 class="leave-w3ls mb-5">3 Comments</h4>
                                <ul class="list-unstyled">
                                    <li class="media">
                                        <img class="mr-3 img-fluid" src="assets/images/sb1.jpg" alt="" />

                                        <div class="media-body">
                                            <h5 class="mt-0 mb-1">Karan Singhania</h5>
                                            <p class="mt-3">This was exactly what I needed after a long work week. The hot towel shave and face massage are highly recommended. The staff is very polite and professional.</p>
                                        </div>
                                    </li>
                                    <li class="media my-5 ml-3">
                                        <img class="mr-3 img-fluid" src="assets/images/sb2.jpg" alt="" />
                                        <div class="media-body">
                                            <h5 class="mt-0 mb-1">Aman Gupta</h5>
                                            <p class="mt-3">I visit every month for my haircut and beard trim. The deep massage really helps with my back pain from sitting at a computer all day. Great place!</p>
                                        </div>
                                    </li>
                                    <li class="media ml-5">
                                        <img class="mr-3 img-fluid" src="assets/images/sb3.jpg" alt="" />
                                        <div class="media-body">
                                            <h5 class="mt-0 mb-1">Vikram Chawla</h5>
                                            <p class="mt-3">Great place and excellent service. I really liked how carefully they styled my beard. I will surely book my next visit soon.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div class="comment-bottom w3pvt_mail_grid_right p-0 my-lg-5 my-4">
                                <h4 class="leave-w3ls mb-5">Leave a Reply</h4>
                                <form action="#" class="w3ls-contact-fm" method="post">

                                    <div class="form-group">
                                        <label>Write Message</label>
                                        <textarea class="form-control" name="Message" placeholder="" required=""></textarea>
                                    </div>
                                    <div class="row leave-comment">
                                        <div class="col-lg-6 form-group">
                                            <label>First Name</label>
                                            <input class="form-control" type="text" name="Name" placeholder="" required="" />
                                        </div>
                                        <div class="col-lg-6 form-group">
                                            <label>Email</label>
                                            <input class="form-control" type="email" name="Email" placeholder="" required="" />
                                        </div>
                                    </div>

                                    <button type="submit" class="btn read mt-3">Submit</button>
                                </form>
                            </div>

                        </div>

                    </div>
                </section>

            </React.Fragment>
        );
    }
}
export default Single;