export const loginUser = async (data) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email && data.password) {
        resolve({
          user: {
            username: "Demo User",
            email: data.email,
          },
          token: "mock-token-123",
        });
      } else {
        reject({ message: "Invalid credentials" });
      }
    }, 1000);
  });
};

export const registerUser = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          username: data.username,
          email: data.email,
        },
        token: "mock-token-123",
      });
    }, 1000);
  });
};
