
import './App.css';

const task = {
    di:'unique_id_001',
    subtitle: 'Subtitle',
    createdAt:'2026-01-04T13:18:31.136Z',
    tags:[

        {
            id:'tag_001',
            text:'Its done',
            icon:'T'
        },
        {
            id:'tag_002',
            text:'Its cancelled',
            icon:'X'
        },
        {
            id:'tag_003',
            text:'Its in progress',
            icon:'p'
        },
        {
            id:'tag_004',
            text:'Just Wrote it',
            icon:'C'
        },
        
    ],
    comments: [
        {id: 'commment_id_001',
            user:{
                avatar: ' xyz.com',
                name:'Abu-Bkker Siddik',
                id: 'user_id_001'
            },
           text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo iste repudiandae reiciendis rem debitis enim atque magnam. Doloribus, ab. Sunt enim eveniet consequatur nihil omnis laboriosam sequi a voluptatum ad.'
        },
    ],
    tasks:[
        {   
            id:'task_001',
            title:'Foggy Nelson',
            text:'Heren to Clean the streets of Hells kitchen',
            status: 'done'
        },
        {
            id:'task_002',
            title:'Louis CK',
            text:'Heren to Clean the streets of Hells kitchen',
            status: 'done'
        },
        {
            id:'task_003',
            title:'Albert Einstein',
            text:'Heren to Clean the streets of Hells kitchen',
            status: 'progress'
        },
        {
            id:'task_004',
            title:'Albert Einstein',
            text:'Heren to Clean the streets of Hells kitchen',
            status: 'progress'
        },
    ]
};


function getDay(dateStr){
    const date = new Date(dateStr).getDay();
   const days = ['Sunday','Monday', 'Tuseday', 'Wednesday', 'Thursday', 'Friday','Saturday'];

    return days[date];


}

function formatDate(dateStr){
    const date = new Date(dateStr);
return `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`
}

const TagListItem = ({tag})=>{

                    return(
                         <li key={tag.id} >
                        <small>{tag.icon}</small> - {tag.text}
                    </li>
                    )
}

const CommentListItem = ({comment})=>{
    return(
                <div key={comment.id} >
                        <h3>{comment.user.name}</h3>
                        <p>{comment.text}</p>
                    </div>
        )
}

const TaskItem = ({task})=>{
    return( <li key={task.id} >
                        <h3>{task.title}</h3>
                        <p>
                            <small> {task.status} </small>
                        </p>
                        <p>{task.text}</p>
                    </li>)
}


const Task_card = ()=>{
   return(
        <div className='day-card'>
            <h1 className='title'>
                {getDay(task.createdAt)} , {formatDate(task.createdAt)}
            </h1>
            <h3 className='sub-title'>
                {task.subtitle}
            </h3>
            <ul className='tag-ul'>
                {task.tags.map((tag)=>( <TagListItem key={tag.id} tag={tag} /> ))}
            </ul>

            <div className='line' />

            <p className='lorem'>Lorem ipsum dolor</p>

            <div className='comment'>
                {task.comments.map((comment)=>(
                        <CommentListItem key={comment.id} comment={comment}/>

                ))}
            </div>
            <ul className='task'>
                {task.tasks.map((task)=>(
                   <TaskItem key={task.id} task={task} />
                ))}
            </ul>
        </div>
    )    

}

const App2= ()=>{
 return <Task_card/>
};

export default App2;