I need chatInputBar to...

take in an entry
once submitted, send it into our json file
have that be reflected...

in order to send it into our json file, I first need to know how to modify our json fill

let's try by having a test page that gives a

Okay let's think through conversations...

at the moment, every message is it's own object...what can we do about that?

When querying, what if we returned all our messages indexed in such a way that they create arrays of messages from earliest to latest, broken up by interruptions
then, we map each of these groups to MESSAGEGROUPS component
within messagegroups, we map all the convrsations. then, once we reach the last one, we map it with the avatar and see original button
original button will open up all translations....
