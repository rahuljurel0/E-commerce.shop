import bannerImg from "../assets/banner.jpg"; 
import "../css/Banner.css";
import { CiDeliveryTruck } from "react-icons/ci";
import { GrProductHunt } from "react-icons/gr";
import { MdOutlinePayment } from "react-icons/md";
const Banner = () => {
  return (
    <div className="banner-section">
      <div className="container">
        <div className="row flex space-between ">
          <div className="col">
            <img src={bannerImg} alt="Shop Banner" className="banner-image" />
          </div>
          <div className="col mt-top-50">
            <h1>winter sale upto 50% off</h1>
            <p className="common-my-20 ">
              Discover amazing deals and products that match your unique style.
              Shop the latest trends, unbeatable discounts, and high-quality
              items at great prices. Enjoy a seamless shopping experience with
              fast delivery, secure payments, and exceptional customer service.
              Find everything you need, from fashion to electronics, home
              essentials, and more. Start exploring today and shop with
              confidence!"
            </p>
            <div className="quality-product flex space-between mt-top-30">
              <div className="product-item flex space-between align-center">
                <div className="product-icon dilivery">
                  <CiDeliveryTruck />
                </div>
                <div>
                  <p>quality</p>
                  <p>product</p>
                </div>
              </div>
              <div className="product-item flex space-between align-center">
                <div className="product-icon product">
                  <GrProductHunt />
                </div>
                <div>
                  <p>fast</p>
                  <p>delivery</p>
                </div>
              </div>
              <div className="product-item flex space-between align-center">
                <div className="product-icon payment">
                  <MdOutlinePayment />
                </div>
                <div>
                  <p>easy</p>
                  <p>payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
