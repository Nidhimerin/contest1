let roles = {
  admin: ["read", "write"],
  user: ["read"],
  staff: ["write"]
};

let checkRole = "user";
let action = "write";

let result = false;

for (let i = 0; i < roles[checkRole].length; i++) {
  if (roles[checkRole][i] == action) {
    result = true;
  }
}

console.log(result);