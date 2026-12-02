let user = {
    name: "Maria",
    age: 25
};

let admin = user;

user = null;

console.log(admin.name);

admin = null;