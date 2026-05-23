
var students = [
  {
    name: "salam",
    fatherName: "kareem malik",
    email: "salam@gmail.com",
    address: "Karachi, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "hamza",
    fatherName: "mumtaz Malik",
    email: "hamza@gmail.com",
    address: "Lahore, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Hassan",
    fatherName: "Raza Ali",
    email: "hassan@gmail.com",
    address: "Islamabad, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Ayesha",
    fatherName: "Siddiqui Ahmed",
    email: "ayesha@gmail.com",
    address: "Multan, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Owais",
    fatherName: "Javed Iqbal",
    email: "owais@gmail.com",
    address: "Faisalabad, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Zoya",
    fatherName: "Shahid Khan",
    email: "zoya@gmail.com",
    address: "Peshawar, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Farhan",
    fatherName: "Ali Raza",
    email: "farhan@gmail.com",
    address: "Quetta, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Maria",
    fatherName: "Iqbal Hussain",
    email: "maria@gmail.com",
    address: "Sukkur, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Hira",
    fatherName: "Shahbaz Shah",
    email: "hira@gmail.com",
    address: "Hyderabad, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"
  },
  {
    name: "Bilal",
    fatherName: "Mehmood Akhtar",
    email: "bilal@gmail.com",
    address: "Bahawalpur, Pakistan",
    phone: "03000000000",
    cnicNo:"40470000000"

  }
];
students.map(std => {
  var tbody = document.getElementById('tbody');
  var tr = `
  <tr>
  <td>${std.name}</td>
  <td>${std.fatherName}</td>
  <td>${std.email}</td>
  <td>${std.phone}</td>
  <td>${std.address}</td>
  <td>${std.cnicNo}</td>
  </tr>
  `;
  tbody.innerHTML += tr;
});