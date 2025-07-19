I want to figure out how our backend might work

message Object

- time
- sentByCurrUser?
- content
- translation

User

- Name
- ID
- Language
- message history

sample object

{
"Name": John Smith,
"ID": User1
"Language": English
"message history": [
{
"time": 1000
"sentByCurrentUser": false
"content": this is the message content
"translation": this is the message translation
},
{
"time": 10001
"sentByCurrentUser": true
"content": this is the second message content
"translation": this is the second message translation

        },
    ]

}
