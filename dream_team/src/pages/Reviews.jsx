import { useState } from "react";
import { useSaveReviewMutation , useGetReviewsQuery, } from "../redux/services/reviewsApi";



const BACKEND_URL = "http://127.0.0.1:8000";

const getAvatarUrl = (avatar, name) => {
  if (!avatar) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "Client"
    )}&background=D5EF69&color=0A0C10`;
  }
  if (avatar.startsWith("http://") || avatar.startsWith("https://")) {
    return avatar;
  }
  return `${BACKEND_URL}/storage/${avatar.replace(/^\/+/, "")}`;
};

export default function Reviews() {
  const { data, isLoading, error } = useGetReviewsQuery();
  const [saveReview, { isLoading: isSubmitting }] = useSaveReviewMutation();

  const [filterRating, setFilterRating] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [newReview, setNewReview] = useState({
    name: "",
    role: "",
    rating: 5,
    comment: "",
  });

  const allReviews = Array.isArray(data) ? data : data?.data || [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px] bg-[#0D0E0F]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#ccff00]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 text-center py-10">
        Failed to load reviews.
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    try {
      await saveReview({
        name: newReview.name.trim(),
        role: newReview.role.trim() || "Client",
        rating: Number(newReview.rating),
        review_date: new Date().toISOString().split("T")[0],
        comment: newReview.comment.trim(),
      }).unwrap();

      setNewReview({ name: "", role: "", rating: 5, comment: "" });
      setShowForm(false);
    } catch (err) {
      setSubmitError(
        err?.data?.message || "Failed to submit review. Please try again."
      );
    }
  };

  const filteredReviews =
    filterRating === 0
      ? allReviews
      : allReviews.filter((r) => Number(r.rating) === filterRating);

  const averageRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((acc, item) => acc + Number(item.rating || 0), 0) /
          allReviews.length
        ).toFixed(1)
      : "0.0";

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="bg-[#0A0C10] text-white min-h-screen py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <span className="text-[#D5EF69] font-semibold text-xs tracking-widest uppercase">
            Client Feedback
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            What Our Clients Say
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Read authentic reviews from businesses and founders we’ve collaborated with.
          </p>
        </div>

        {/* Rating Summary Card */}
        <div className="bg-[#11161B] border border-gray-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-center sm:text-left">
              <span className="text-5xl font-black text-[#D5EF69]">
                {averageRating}
              </span>
              <span className="text-gray-400 text-sm block">out of 5.0</span>
            </div>
            <div>
              <div className="flex text-amber-400 gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-gray-400">
                Based on {allReviews.length} verified reviews
              </p>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#D5EF69] text-[#0A0C10] font-bold text-sm px-6 py-3 rounded-2xl hover:bg-white transition-all cursor-pointer"
          >
            {showForm ? "Close Form" : "Write a Review"}
          </button>
        </div>

        {/* Add Review Form (Toggle) */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-[#11161B] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-4 animate-fadeIn"
          >
            <h3 className="text-xl font-bold text-white mb-4">
              Leave Your Feedback
            </h3>

            {submitError && (
              <div className="bg-red-500/10 border border-red-500/40 text-red-300 text-xs rounded-xl px-4 py-3">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) =>
                    setNewReview({ ...newReview, name: e.target.value })
                  }
                  placeholder="e.g. John Doe"
                  className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">
                  Your Role / Company
                </label>
                <input
                  type="text"
                  value={newReview.role}
                  onChange={(e) =>
                    setNewReview({ ...newReview, role: e.target.value })
                  }
                  placeholder="e.g. CEO at Agency"
                  className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400 block mb-1">Rating</label>
              <select
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: Number(e.target.value) })
                }
                className="w-full sm:w-48 bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D5EF69]"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                <option value={3}>⭐⭐⭐ (3/5)</option>
                <option value={2}>⭐⭐ (2/5)</option>
                <option value={1}>⭐ (1/5)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 block mb-1">
                Your Review *
              </label>
              <textarea
                rows={4}
                required
                value={newReview.comment}
                onChange={(e) =>
                  setNewReview({ ...newReview, comment: e.target.value })
                }
                placeholder="Share your experience working with us..."
                className="w-full bg-[#0A0C10] border border-gray-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D5EF69]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#D5EF69] text-[#0A0C10] font-bold text-sm px-6 py-3 rounded-xl hover:bg-white transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs text-gray-400 mr-2 shrink-0">Filter by:</span>
          {[0, 5, 4, 3].map((star) => (
            <button
              key={star}
              onClick={() => setFilterRating(star)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                filterRating === star
                  ? "bg-[#D5EF69] text-[#0A0C10]"
                  : "bg-[#11161B] text-gray-400 border border-gray-800 hover:text-white"
              }`}
            >
              {star === 0 ? "All Reviews" : `${star} Stars`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#11161B] border border-gray-800 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:border-gray-700 transition-all"
            >
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Number(rev.rating) ? "fill-current" : "fill-gray-700"
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Comment Text */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Details */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-800/60">
                <div className="flex items-center gap-3">
                  <img
                    src={getAvatarUrl(rev.avatar, rev.name)}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-700"
                  />
                  <div>
                    <h5 className="text-white text-sm font-bold">{rev.name}</h5>
                    <p className="text-gray-500 text-xs">{rev.role}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {formatDate(rev.review_date)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}