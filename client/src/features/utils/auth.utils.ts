export const isAuthenticated = () => {
  // TODO verify with backend
  const authToken = localStorage.getItem("authToken");
  return !!authToken;
};
