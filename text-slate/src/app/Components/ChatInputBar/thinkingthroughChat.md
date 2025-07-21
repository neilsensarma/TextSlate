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

Atm, I have a controller for the translation that says whether or not to translate. I'm going to remove it entirely and take in the language input of the user

Okay, I now have a working translation container and it populates the backend correctly. What needs to happen now is not only should it send a message but should also trigger an event for
the system to write. The way a system will write is:

Inside of chatInputBar, on handleInput, not only do we mutate the database, but we also need to write a response in the original language, get its translation, then mutate the database again. So!

1.
