let student={
    name:"Dev",
    age:20,
    listMonHoc:[
        {subject:"Math",score:9},
        {subject:"English",score:7.5},
        {subject:"Physics",score:6},
        {subject:"Literatur",score:8.5}    
    ]
}

function getStudentSummary(student){
    let {
        name:name,
        age:age
    }=student
    let log;
    let score=student.listMonHoc.map(e=>e.score)
    let avr=score.reduce((acc,cur)=>acc+cur,0)/4
    avr.toFixed(2)
    if(avr<5){
      log="-> Hoc sinh yeu"
    }
    else if( avr < 7){
        log="-> Hoc sinh trung binh"
    }
    else if( avr <8.5){
        log="-> Hoc sinh kha"
    }
    else{
        log="-> Hoc sinh gioi"
    }
    let min=student.listMonHoc.reduce((a,b)=>a.score<b.score ? a:b)
    let max=student.listMonHoc.reduce((a,b)=>a.score>b.score ? a:b)
    console.log(`${name} is ${age} year old.
        Average score:${avr} ${log}
        Best subject:${max.subject} ${(max.score)} 
        Weakest subject:${min.subject} ${(min.score)}`)
}

getStudentSummary(student)