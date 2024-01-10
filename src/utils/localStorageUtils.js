export const getWishlistIdsFromLocalStorage = () => {

    return JSON.parse(localStorage.getItem('wishlist'))??[];
    // const wishlistString = localStorage.getItem('wishlist');
    // return wishlistString ? JSON.parse(wishlistString) : [];
  };