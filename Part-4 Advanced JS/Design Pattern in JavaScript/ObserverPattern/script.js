// Topic -> Observer Pattern

// The Observer Pattern lets one object (the “subject”) automatically notify other objects (the “observers”) when something changes.

// Think of YouTube notifications:
// You (observer) subscribe to a channel (subject).
// When the channel uploads a video, you get notified automatically.
// That’s exactly what the Observer Pattern does in code.


class YoutubeChannel {   // You created a “Subject”
    constructor() {
        this.subscribers = [];    // “Subject” that keeps a list of observers.
    }
    subscibe(users){
        this.subscribers.push(user);
        user.update(`You have subscribed the channel.`);
    }
    unsubscribe(user){
        this.subscribers = this.subscribers.filter((sub) => sub !== user);
        user.update(`${user.name}, You have un-subscribed the channel.`);
    }
    notify(message){
        this.subscribers.forEach(sub => sub.update(message));
    }
}

class User {
    constructor(name) {
        this.name = name;
    }
    update(data) {
        console.log(`${this.name}, ${data}`);
    }
}

let sheryians = new YoutubeChannel();
let user1 = new User("Harsh");
let user2 = new User("Amit");

sheryians.subscibe(user1);
sheryians.subscibe(user2);

sheryians.notify("new video uploaded..");