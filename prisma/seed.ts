import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()
const main = async () => {
    const role = await prisma.role.createMany({
        data : [
            { name: "manager" },
            { name: "writer" },
            { name: "reader" },
            { name: "viewer" },
            { name: "referances"}
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${role.count} دور`)

    const permission = await prisma.permission.createMany({
        data : [
            { name: "create_post" },
            { name: "edit_post" },
            { name: "delete_post" },
            { name: "publish_post" },
            { name: "manage_users" },
            { name: "manage_comments" },
            { name: "view_analytics" },
            { name: "edit_profile" },
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${permission.count} صلاحية`)

    const permissionRole = await prisma.permissionRole.createMany({
        data : [
            // manager - جميع الصلاحيات
            { role_id: 1, permission_id: 1 },
            { role_id: 1, permission_id: 2 },
            { role_id: 1, permission_id: 3 },
            { role_id: 1, permission_id: 4 },
            { role_id: 1, permission_id: 5 },
            { role_id: 1, permission_id: 6 },
            { role_id: 1, permission_id: 7 },
            { role_id: 1, permission_id: 8 },

            // writer - إنشاء وتعديل
            { role_id: 2, permission_id: 1 },
            { role_id: 2, permission_id: 2 },
            { role_id: 2, permission_id: 8 },

            // viewer - إنشاء، تعديل، نشر
            { role_id: 4, permission_id: 1 },
            { role_id: 4, permission_id: 2 },
            { role_id: 4, permission_id: 4 },
            { role_id: 4, permission_id: 8 },

            // referances - عرض التحليلات
            { role_id: 5, permission_id: 7 },
            { role_id: 5, permission_id: 8 },
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${permissionRole.count} علاقة صلاحية`)

    const user = await prisma.user.createMany({
        data: [
            { name: "ahmad", email: "ahmad@gmail.com", password: "$2b$10$examplehashedpassword1", image: "ahmad.jpg", role_id: 1},
            { name: "mohammad", email: "mohammad@gmail.com", password: "$2b$10$examplehashedpassword2", image: "mohammad.jpg", role_id: 2},
            { name: "omar", email: "omar@gmail.com", password: "$2b$10$examplehashedpassword2", image: "omar.jpg", role_id: 2},
            { name: "sara", email: "sara@gmail.com", password: "$2b$10$examplehashedpassword3", image: "sara.jpg", role_id: 3},
            { name: "aya", email: "aya@gmail.com", password: "$2b$10$examplehashedpassword4", image: "aya.jpg", role_id: 4},
            { name: "lana", email: "lana@gmail.com", password: "$2b$10$examplehashedpassword5", image: "lana.jpg", role_id: 5},
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${user.count} مستخدم`)

    const category = await prisma.category.createMany({
        data: [
            { name: "programming"},
            { name: "design"},
            { name: "marketing"},
            { name: "AI"},
            { name: "technic"},
            { name: "self develop"}
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${category.count} تصنيف`)

    const post = await prisma.post.createMany({
        data: [
            {
                title: "مقدمة في React.js",
                description: "مقال شامل عن أساسيات React.js ومميزاتها",
                image: "react.jpg",
                user_id: 2,
                category_id: 1
            },
            {
                title: "أفضل ممارسات التصميم UX/UI",
                description: "دليل شامل لأفضل ممارسات تجربة المستخدم",
                image: "design.jpg",
                user_id: 3,
                category_id: 2
            },
            {
                title: "استراتيجيات التسويق الرقمي 2024",
                description: "أحدث استراتيجيات التسويق الرقمي الفعال",
                image: '',
                user_id: 2,
                category_id: 3
            },
            {
                title: "الذكاء الاصطناعي في تطوير الويب",
                description: "كيف يغير الذكاء الاصطناعي عالم تطوير الويب",
                image: "ai.jpg",
                user_id: 5,
                category_id: 4
            },
            {
                title: "نصائح لتحسين الأداء في Next.js",
                description: "طرق عملية لتحسين أداء تطبيقات Next.js",
                image: '',
                user_id: 3,
                category_id: 1
            },
            {
                title: "كيفية إدارة الوقت بشكل فعال",
                description: "استراتيجيات عملية لإدارة الوقت بفعالية",
                image: "time.jpg",
                user_id: 5,
                category_id: 6
            }
        ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${post.count} مقال`)

    const tag = await prisma.tag.createMany({
        data: [
            { name: "React" },
            { name: "JavaScript" },
            { name: "تصميم" },
            { name: "UX" },
            { name: "تسويق" },
            { name: "ذكاء اصطناعي" },
            { name: "NextJS" },
            { name: "أداء" },
            { name: "تطوير شخصي" },
            { name: "إدارة وقت" }
    ],
        skipDuplicates: true,
    })
    console.log(`تم إدخال ${tag.count} وسم`)

    const postTag = await prisma.postTag.createMany({
        data: [
            {post_id: 1, tag_id: 1},
            {post_id: 1, tag_id: 2},
            {post_id: 2, tag_id: 3},
            {post_id: 2, tag_id: 4},
            {post_id: 3, tag_id: 5},
            {post_id: 4, tag_id: 6},
            {post_id: 5, tag_id: 7},
            {post_id: 6, tag_id: 10},
        ],
        skipDuplicates: true
    })
    console.log(`تم إدخال ${postTag.count} علاقة وسم`)

    const comment = await prisma.comment.createMany({
        data: [
            {
                content: "مقال رائع! شكراً على المعلومات القيمة",
                image: '',
                user_id: 4,
                post_id: 1
            },
            {
                content: "أتمنى المزيد من المقالات عن React",
                image: '',
                user_id: 6,
                post_id: 1
            },
            {
                content: "التصميم جميل جداً، هل لديك نصائح إضافية؟",
                image: "design_comment.jpg",
                user_id: 1,
                post_id: 2,
            },
            {
                content: "استراتيجيات التسويق مفيدة جداً للشركات الناشئة",
                image: '',
                user_id: 5,
                post_id: 3
            },
            {
                content: "الذكاء الاصطناعي سيغير المستقبل بلا شك",
                image: '',
                user_id: 2,
                post_id: 4
            },
            {
                content: "نصائح Next.js ساعدتني في تحسين مشروعي",
                image: '',
                user_id: 4,
                post_id: 5
            },
            {
                content: "إدارة الوقت من أهم مهارات النجاح",
                image: '',
                user_id: 3,
                post_id: 6
            },
            {
                content: "أعجبني أسلوب الشرح البسيط والواضح",
                image: '',
                user_id: 6,
                post_id: 2
            }
        ],
        skipDuplicates: true
    })
    console.log(`تم إدخال ${comment.count} تعليق`)

    const reaction = await prisma.reaction.createMany({
    data: [
        { name: "إعجاب"},
        { name: "حب"},
        { name: "ضحك"},
        { name: "تعجب"},
        { name: "دعم"}
    ],
    skipDuplicates: true,
    })
    console.log(`تم إدخال ${reaction.count} تفاعل`)

    const userPostReaction = await prisma.userPostReaction.createMany({
    data: [
        { user_id: 1, post_id: 1, reaction_id: 1 },
        { user_id: 3, post_id: 1, reaction_id: 2 },
        { user_id: 4, post_id: 1, reaction_id: 1 },
        { user_id: 5, post_id: 2, reaction_id: 1 },
        { user_id: 6, post_id: 2, reaction_id: 4 },
        { user_id: 2, post_id: 3, reaction_id: 5 },
        { user_id: 4, post_id: 4, reaction_id: 1 },
        { user_id: 1, post_id: 4, reaction_id: 2 },
        { user_id: 3, post_id: 5, reaction_id: 1 },
        { user_id: 6, post_id: 6, reaction_id: 5 }
    ],
    skipDuplicates: true,
    })
    console.log(`تم إدخال ${userPostReaction.count} تفاعل مع المقالات`)

    const userCommentReaction = await prisma.userCommentReaction.createMany({
    data: [
        { user_id: 2, comment_id: 1, reaction_id: 1 },
        { user_id: 3, comment_id: 1, reaction_id: 5 },
        { user_id: 5, comment_id: 3, reaction_id: 1 },
        { user_id: 6, comment_id: 4, reaction_id: 1 },
        { user_id: 1, comment_id: 5, reaction_id: 2 },
        { user_id: 4, comment_id: 6, reaction_id: 1 },
        { user_id: 2, comment_id: 7, reaction_id: 5 },
        { user_id: 3, comment_id: 8, reaction_id: 1 }
    ],
    skipDuplicates: true,
    })
    console.log(`تم إدخال ${userCommentReaction.count} تفاعل مع التعليقات`)
}
main()
.then(() => console.log(" Seeder completed successfully!"))
.catch((error) => console.log("Error in seeder:", error))
.finally(() => prisma.$disconnect())