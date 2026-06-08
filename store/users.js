const users = new Map();

function findUser(email) {
  return users.get(email.toLowerCase());
}

function createUser({ name, email, passwordHash }) {
  const user = {
    id: `user_${users.size + 1}`,
    name,
    email: email.toLowerCase(),
    passwordHash,
  };
  users.set(user.email, user);
  return user;
}

module.exports = { findUser, createUser };
