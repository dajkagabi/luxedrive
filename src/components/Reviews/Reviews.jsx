import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';


import profilePic1 from '../../assets/img1.jpg'; 
import profilePic2 from '../../assets/img2.jpg';
import profilePic3 from '../../assets/img3.jpg';
import profilePic4 from '../../assets/img4.jpg';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('https://dummyjson.com/comments');
        const data = await response.json();
        
        
        const selectedComments = data.comments.slice(0, 4);

       
        const transformedReviews = selectedComments.map((comment, index) => {
          let newBody;
          let newImage;
          let newTitle;

          switch (index) {
            case 0:
              newBody = "Absolutely exceptional service. The Lamborghini was pristine and the concierge service made everything seamless. This is luxury redefined.";
              newImage = profilePic1;
              newTitle = "CEO, Tech Innovations";
              break;
            case 1:
              newBody = "From booking to return, every detail was perfect. The Rolls-Royce Phantom made my Milan fashion week unforgettable. Pure elegance.";
              newImage = profilePic2;
              newTitle = "Fashion Designer";
              break;
            case 2:
              newBody = "I've used many luxury car services, but LuxeDrive is in a league of its own. The McLaren 720S and white-glove service exceeded all expectations.";
              newImage = profilePic3;
              newTitle = "Investment Banker";
              break;
            case 3:
              newBody = "The attention to detail is remarkable. Every vehicle is immaculate, and the staff anticipates your every need. Truly five-star luxury.";
              newImage = profilePic4;
              newTitle = "Art Collector";
              break;
            default:
              newBody = comment.body;
              newImage = null;
              newTitle = "Satisfied Client";
          }

          return {
            id: comment.id,
            body: newBody,
            user: {
              ...comment.user,
              image: newImage,
              title: newTitle
            }
          };
        });

        setReviews(transformedReviews);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gray-50 flex justify-center items-center">
        <p>Loading reviews...</p>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
     

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            What Our <span className="text-red-600">Clients</span> Say
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover why discerning clients choose LuxeDrive for their most important journeys.
          </p>
        </div>

    
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-8">
              

              <div className="flex justify-between items-center mb-4">
                <div className="flex text-yellow-400">
                  <FaStar className="w-5 h-5" />
                  <FaStar className="w-5 h-5" />
                  <FaStar className="w-5 h-5" />
                  <FaStar className="w-5 h-5" />
                  <FaStar className="w-5 h-5" />
                </div>
                <FaQuoteLeft className="text-gray-300 w-8 h-8 opacity-75" />
              </div>

              <p className="text-gray-600 italic mb-6">
                "{review.body}"
              </p>

              
              <div className="flex items-center">
                <img
                  src={review.user.image}
                  alt={review.user.fullName}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{review.user.fullName}</h4>
                  <p className="text-sm text-gray-500">{review.user.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;