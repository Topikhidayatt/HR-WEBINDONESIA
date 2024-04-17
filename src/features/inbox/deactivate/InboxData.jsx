export const inboxList = [
  {
    id: 7,
    userId: 8,
    message: {
      subject: "TokenPage Content",
      meta: {
        tags: [
          { text: "Management", color: "danger" },
          { text: "Team", color: "info" },
        ],
        inbox: true,
        unread: true,
        checked: false,
        favourite: false,
        archived: false,
      },
      reply: [
        {
          replyId: "rep_1",
          userId: 8,
          to: { user: 6, bcc: "team@softnio.com" },
          attachment: [{ fileName: "error-file.jpg" }, { fileName: "full-page-error.jpg" }],
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: ["Hello team", "I need to add some content in the tokenPage", "Thank you"],
        },
        {
          replyId: "rep_2",
          userId: 6,
          to: { user: 8, bcc: "team@softnio.com" },
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: ["Hi", "Can you specify which application you are taking about?", "Thank you"],
        },
        {
          replyId: "rep_3",
          userId: 8,
          to: { user: 6, bcc: "team@softnio.com" },
          attachment: [{ fileName: "error-file.jpg" }, { fileName: "full-page-error.jpg" }],
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: ["Hello team", "Please check attached files.", "Thank you"],
        },
      ],
    },
  },
  {
    id: 8,
    userId: 1,
    message: {
      subject: "Feedback about license and policies",
      meta: {
        tags: [{ text: "Team", color: "info" }],
        inbox: true,
        unread: false,
        checked: false,
        favourite: true,
        archived: false,
      },
      reply: [
        {
          replyId: "rep_1",
          userId: 1,
          to: { user: 6 },
          attachment: [{ fileName: "error-file.jpg" }, { fileName: "full-page-error.jpg" }],
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: [
            "Hello team",
            "Can you clear out some of the policies, I am facing difficulties understanding them.",
            "Thank you",
          ],
        },
        {
          replyId: "rep_2",
          userId: 6,
          to: { user: 1 },
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: ["Yes sure", "Can you elaborate your concern?", "Thank you"],
        },
        {
          replyId: "rep_3",
          userId: 1,
          to: { user: 6 },
          attachment: [{ fileName: "error-file.jpg" }, { fileName: "full-page-error.jpg" }],
          date: "14 Jan, 2020",
          time: "09:30 AM",
          replyMessage: [
            "Hello team",
            "Point number two is where i cant get my head around!, Look at the screenshots",
            "Thank you",
          ],
        },
      ],
    },
  },
];