import { prisma } from "./lib/prisma";

// async function run() {
//     const createUser = await prisma.user.create({
//         data:{
//             name:"Abid Hasan Ayon",
//             email:"afsdond@gmail.com"
//             // Email must be unique or you will get error
//         }
//     })
//     console.log("created User",createUser )
// }
// run()

// async function run() {
//     const createPost = await prisma.post.create({
//         data:{
//             title:"My name is King khan",
//             Content:"Conetnt",
//             authorId:1
//         }
//     })
//     console.log("created post",createPost)
// }
// run()


async function run() {
    const createdProfile = await prisma.profile.create({
        data:{
            bio:"I will be an millionier brefore 2030 IN SHA ALLAH",
            userId:1
        }
    })
    console.log("cerated Profile",createdProfile)
}
run()