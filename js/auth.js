export const getUser = () => {
  const saved = localStorage.getItem('user');
  return JSON.parse(saved);
};

export const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const removeUser = () => {
  localStorage.removeItem('user');
};
