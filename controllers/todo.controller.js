const controller = require('../controllers/service.controller');

// let task = [
//     "BTCN04",
//     "Study hard",
//     "Graduate",
//     "Intern/Fresher"
// ];

// let complete = ['BTCN01', 'BTCN02', 'BTCN03'];



module.exports.postAddTask =  function(req, res) {
    let task = req.session.task;
    let newTask = req.body.newTask;
    task.push(newTask);
    res.redirect("/todo");
};

module.exports.postRemoveTask = function(req, res) {
    let complete = req.session.complete;
    let task = req.session.task;
    let completeTask = req.body.check;

    if (typeof completeTask === "string") {
        complete.push(completeTask);
        task.splice(task.indexOf(completeTask), 1);
    }
    else if (typeof completeTask === "object") {
        for (var i = 0; i < completeTask.length; i++) {
            complete.push(completeTask[i]);
            task.splice(task.indexOf(completeTask[i]), 1);
        }
    }
    res.redirect("/todo");
};

module.exports.postEditTask = function(req, res) {
    let task = req.session.task;
    let oldTask = req.body.oldTask;
    let newTask = req.body.newTask;

    let index = task.indexOf(oldTask);
    if (index !== -1) {
        task[index] = newTask;
    }
    res.redirect("/todo");
};

module.exports.postReorderTasks = function(req, res) {
    let task = req.session.task;
    let newOrder = req.body.order;

    if (newOrder && Array.isArray(newOrder)) {
        let reorderedTasks = [];
        for (let i = 0; i < newOrder.length; i++) {
            let taskIndex = parseInt(newOrder[i]);
            if (task[taskIndex] !== undefined) {
                reorderedTasks.push(task[taskIndex]);
            }
        }
        req.session.task = reorderedTasks;
    }
    res.json({ success: true });
};

module.exports.index = function(req, res) {
    const userId = req.session.userId;
    let task = req.session.task;
    let complete = req.session.complete;
    const user = controller.findUserById(userId);
    if(!userId){
        res.redirect('/auth/login');
    }
    res.render('todo/index', {title: 'Todo app', user, task: task, complete: complete});
};