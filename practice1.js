const student={
    Name:"MANVI",
    Age:20,
}
const studentName={...student};
studentName.address={
    block_name:"B&F",
    room_no:"504",
    Residencial:"SuperTech"
}
const [name,age,address,address_room]=[studentName.Name,studentName.Age,studentName.address.block_name,studentName.address.room_no];
console.log(name,age,address,address_room);
console.log(studentName);