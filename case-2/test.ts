
type IComment = {
  commentId: number;
  commentContent: string;
  replies?: IComment[];
};

const comments: IComment[] = [
  {
    commentId: 1,
    commentContent: "Hai",
    replies: [
      {
        commentId: 11,
        commentContent: "Hai juga",
        replies: [
          { commentId: 111, commentContent: "Haai juga hai jugaa" },
          { commentId: 112, commentContent: "Haai juga hai jugaa" },
        ],
      },
      {
        commentId: 12,
        commentContent: "Hai juga",
        replies: [{ commentId: 121, commentContent: "Haai juga hai jugaa" }],
      },
    ],
  },
  { commentId: 2, commentContent: "Halooo" },
];

const countComments = (comments: IComment[]): number =>
  comments.reduce(
    (total, comment) =>
      total + 1 + (comment.replies ? countComments(comment.replies) : 0),
    0
  );

console.log("=".repeat(60));
console.log("CASE 2 (Declarative reduce)");
console.log("=".repeat(60));

console.log(`\nTotal komentar (termasuk semua replies): ${countComments(comments)}`);