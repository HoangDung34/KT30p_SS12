let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function genderNu() {
    let finds = students.filter(student => student.gender === "Nữ");
    console.log(finds);

    let pointHigh = finds.reduce((max, student) => {
        return student.score > max.score ? student : max;
    });
    console.log(pointHigh);

    let pointReduce = finds.reduce((min, student) => {
        return student.score < min.score ? student : min;
    });
    console.log(pointReduce);
    
}
genderNu();

function completePoint() {
    let highestPoint = students.filter(p => p.score >= 5.0);
    console.log(highestPoint);
}

completePoint();



