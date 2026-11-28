import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import PricingSection from "../../sections/PricingSection";
import { useUnlikeServiceMutation , useGetLikedServicesQuery } from "../../redux/services/servicesApi";

export default function FavoriteServices() {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, error } = useGetLikedServicesQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [unlikeService] = useUnlikeServiceMutation();

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  const handleRemoveFavorite = async (serviceId) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      await unlikeService(serviceId).unwrap();
    } catch (err) {
      console.error("Failed to remove favorite:", err);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-[#0A0C10]">
        <div className="max-w-3xl mx-auto text-center bg-[#131C22] border border-gray-800/80 rounded-3xl p-10 space-y-5">
          <p className="text-[#D5EF69] font-bold text-xs uppercase tracking-widest">
            Favorite Services
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Sign In to View Your Saved Services
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm">
            Log in to your account to access and manage the services you liked.
          </p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="bg-[#D5EF69] text-[#0A0C10] font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl hover:bg-white transition-all cursor-pointer"
          >
            Go to Login
          </button>
        </div>
      </section>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px] bg-[#0A0C10]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D5EF69]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 text-center py-16 bg-[#0A0C10]">
        Failed to load favorite services.
      </div>
    );
  }

  const favoriteServices = Array.isArray(data)
    ? data
    : data?.data || data?.services || [];

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 bg-[#0A0C10]">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <p className="text-[#D5EF69] font-bold text-xs uppercase tracking-widest mb-3">
          Saved Collection
        </p>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
          My Favorite Services
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto mb-16">
          All the digital solutions you bookmarked in one place.
        </p>

        {/* Grid or Empty State */}
        {favoriteServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
            {favoriteServices.map((service, index) => {
              const serviceId = service.service_id ?? service.id ?? index;
              const isPopular = service.plan === "DEVELOPMENT" || service.popular;
              const features = Array.isArray(service.features)
                ? service.features
                : typeof service.features === "string"
                ? JSON.parse(service.features)
                : [];

              return (
                <div
                  key={serviceId}
                  className={`group relative flex flex-col justify-between rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 ${
                    isPopular
                      ? "bg-[#131C22] border-[#D5EF69]/50 shadow-xl shadow-[#D5EF69]/5"
                      : "bg-[#131C22] border-gray-800/80 hover:border-gray-700"
                  }`}
                >
                  {/* Image & Header Container */}
                  <div>
                    <div className="relative w-full h-48 overflow-hidden bg-gray-900">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131C22] via-[#131C22]/30 to-transparent"></div>

                      {/* Liked Heart Button (Remove from Favorites) */}
                      <button
                        type="button"
                        onClick={() => handleRemoveFavorite(serviceId)}
                        aria-label="Remove from favorites"
                        title="Remove from favorites"
                        className="absolute top-4 left-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-[#0A0C10]/70 backdrop-blur-sm border border-gray-700 text-white hover:border-[#D5EF69] hover:scale-110 transition-all duration-300 cursor-pointer"
                      >
                        <FaHeart className="w-4 h-4 text-red-500" />
                      </button>

                      {/* Popular Badge */}
                      {isPopular && (
                        <span className="absolute top-4 right-4 bg-[#D5EF69] text-[#0A0C10] text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-lg tracking-wider">
                          Most Popular
                        </span>
                      )}

                      {/* Category Tag */}
                      <span className="absolute bottom-3 left-6 text-xs font-bold text-[#D5EF69] uppercase tracking-wider">
                        {service.plan}
                      </span>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 sm:p-8 text-left">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#D5EF69] transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                        {service.description}
                      </p>

                      {/* Key Features List */}
                      {features.length > 0 && (
                        <div className="border-t border-gray-800/80 pt-5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-3">
                            What's Included:
                          </p>
                          <ul className="space-y-2.5">
                            {features.slice(0, 4).map((feature, fIndex) => (
                              <li
                                key={fIndex}
                                className="flex items-center gap-2.5 text-xs text-gray-300 font-medium"
                              >
                                <svg
                                  className="w-4 h-4 text-[#D5EF69] shrink-0"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2.5"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                <span className="truncate">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer Action Button */}
                  <div className="p-6 sm:p-8 pt-0">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(service)}
                      className="w-full py-3.5 px-6 rounded-2xl bg-[#0A0C10] border border-gray-700 text-white font-semibold text-sm hover:border-[#D5EF69] hover:text-[#D5EF69] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group-hover:bg-[#D5EF69] group-hover:text-[#0A0C10] group-hover:border-[#D5EF69]"
                    >
                      <span>View Pricing & Plans</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="max-w-xl mx-auto bg-[#131C22] border border-gray-800/80 rounded-3xl p-10 space-y-4">
            <p className="text-gray-400 text-sm">
              You haven't liked any services yet.
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-[#D5EF69] text-[#0A0C10] font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl hover:bg-white transition-all cursor-pointer"
            >
              Browse Services
            </button>
          </div>
        )}
      </div>

      {/* Pricing Modal */}
      <PricingSection
        service={selectedService}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}