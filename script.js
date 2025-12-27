// Add member popup logic 

let membersData = [];



function openAddMember() {
    let addUserForm = document.querySelector('#addusers')
    let openAddMemForm = document.querySelector('#addMemberBtn')
    let cancelMember = document.querySelector('.cancelMember')


    openAddMemForm.addEventListener('click', function () {
        addUserForm.style.display = "flex"
    })

    cancelMember.addEventListener('click', function () {
        addUserForm.style.display = "none"
    })
}

openAddMember()


function addMembers() {

    // adding member logic 


    let addUserForm = document.querySelector('#addusers')

    const form = document.getElementById("memberForm");

    const allUsers = document.querySelector(".all-users");

    let totalRevenueValue = 0;



    // form handling

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const lettersSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbersSet = "1234567890";

        function createMembershipId() {
            let letters = "";
            let numbers = "";

            for (let i = 0; i < 2; i++) {
                letters += lettersSet[Math.floor(Math.random() * lettersSet.length)];
            }

            for (let i = 0; i < 6; i++) {
                numbers += numbersSet[Math.floor(Math.random() * numbersSet.length)];
            }

            return letters + "-" + numbers;
        }

        const name = e.target.fullName.value.trim(); //name
        const photoFile = e.target.photo.files[0]; // photo
        const memberFees = Number(e.target.fees.value.trim()) //fees
        const memberStatus = e.target.status.value //status
        const memberContact = e.target.contact.value.trim(); //contact
        const memberAge = Number(e.target.age.value.trim()) //age
        const memberGender = e.target.gender.value // gender
        const dateOfJoin = e.target.doj.value // DOJ







        // update members 

        function updateTotalMembers(change) {
            let totalMembers = document.querySelector('#totalMembers');
            let currentTotal = Number(totalMembers.innerText);

            totalMembers.innerText = currentTotal + change;
        }



        function updateActiveCount(change) {
            let activeCount = document.querySelector('#activeCount');
            let current = Number(activeCount.innerText);
            activeCount.innerText = current + change;
        }


        if (!name) {
            alert("Name is required");
            return;
        }

        // 🔹 static membership number (for now)
        const membershipNumber = createMembershipId();

        // 🔹 image preview
        const imageURL = photoFile ? URL.createObjectURL(photoFile) : "https://i.pinimg.com/1200x/7e/a0/38/7ea038488e43e5fec504d17fedc52723.jpg";

        // .users
        const users = document.createElement("div");
        users.className = "users";

        // .user-pic
        const userPic = document.createElement("div");
        userPic.className = "user-pic";

        const img = document.createElement("img");
        img.src = imageURL;
        img.alt = name;

        userPic.appendChild(img);

        // .user-info
        const userInfo = document.createElement("div");
        userInfo.className = "user-info";

        const h1 = document.createElement("h1");
        h1.innerText = name;

        const p = document.createElement("p");
        p.innerText = `Membership Number: ${membershipNumber}`;

        userInfo.append(h1, p);

        // final structure
        users.append(userPic, userInfo);

        // 👉 current place only
        allUsers.appendChild(users);

        updateTotalMembers(1)

        if (memberStatus === "active") {
            updateActiveCount(1);
        }


        form.reset();

        addUserForm.style.display = "none";


        const member = {
            memberId: membershipNumber,
            name: name,
            age: memberAge,
            contact: memberContact,
            status: memberStatus,
            fees: memberFees,
            photo: imageURL,
            doj: dateOfJoin
        };

        membersData.push(member);

        console.log(membersData);



        // increase money earned 

        let totalRevenueGym = document.querySelector('#totalRevenue')

        function totalRevenue(memberFees) {

            totalRevenueValue = totalRevenueValue + memberFees

            totalRevenueGym.innerHTML = `₹ ${totalRevenueValue}`

        }

        totalRevenue(memberFees)

        // active/paused user logic






        // manage member logic

        function manageMembers() {

            // .userField
            const userField = document.createElement("div");
            userField.className = "userField";

            // ---------- Column 1 : Membership ID ----------
            const user1 = document.createElement("div");
            user1.className = "user";

            const h1_1 = document.createElement("h1");
            h1_1.innerText = membershipNumber;

            user1.appendChild(h1_1);

            // ---------- Column 2 : Name ----------
            const user2 = document.createElement("div");
            user2.className = "user";

            const h1_2 = document.createElement("h1");
            h1_2.innerText = name;

            user2.appendChild(h1_2);

            // ---------- Column 3 : Contact ----------
            const user3 = document.createElement("div");
            user3.className = "user";

            const h1_3 = document.createElement("h1");
            h1_3.innerText = memberContact;

            user3.appendChild(h1_3);

            // ---------- Column 4 : Fees ----------
            const user4 = document.createElement("div");
            user4.className = "user";

            const h1_4 = document.createElement("h1");
            h1_4.innerText = `₹ ${memberFees}`;

            user4.appendChild(h1_4);

            // ---------- Column 5 : Status ----------
            const user5 = document.createElement("div");
            user5.className = "user";

            const h1_5 = document.createElement("h1");
            h1_5.innerText = memberStatus;

            user5.appendChild(h1_5);

            // ---------- Column 6 : Actions ----------
            const user6 = document.createElement("div");
            user6.className = "user";

            const userActions = document.createElement("div");
            userActions.className = "userActions";

            const viewBtn = document.createElement("button");
            viewBtn.innerHTML = `<i class="ri-eye-fill"></i>`;



            const editBtn = document.createElement("button");
            editBtn.innerHTML = `<i class="ri-pencil-fill"></i>`;

            const deleteBtn = document.createElement("button");
            deleteBtn.innerHTML = `<i class="ri-delete-bin-6-fill"></i>`;



            userActions.append(viewBtn, editBtn, deleteBtn);
            user6.appendChild(userActions);

            // ---------- Final append ----------
            userField.append(
                user1,
                user2,
                user3,
                user4,
                user5,
                user6
            );

            // 👉 Append where needed




            document.querySelector('.members-wrapper').appendChild(userField);

            // view user 

            viewBtn.addEventListener('click', function () {
                viewMember({
                    name,
                    photo: imageURL,
                    gender: memberGender,
                    contact: memberContact,
                    doj: dateOfJoin,
                    age: memberAge,
                    status: memberStatus,
                    fees: memberFees
                })
            })

            // delete user 

            deleteBtn.addEventListener('click', () => {
                userField.remove();
                users.remove();

                updateTotalMembers(-1)

                if (memberStatus === "active") {
                    updateActiveCount(-1);
                }

            })


        }

        manageMembers()




        function viewMember(member) {




            // parent container jahan append karna hai
            let appendCard = document.querySelector('.appendCard')

            const oldCard = appendCard.querySelector('.memberCard');
            if (oldCard) oldCard.remove();

            // memberCard
            const memberCard = document.createElement("div");
            memberCard.className = "memberCard";

            // card
            const card = document.createElement("div");
            card.className = "card";

            // avatar
            const avatar = document.createElement("div");
            avatar.className = "avatar";

            const img = document.createElement("img");
            img.src = member.photo;
            img.alt = "";

            avatar.appendChild(img);

            // name
            const name = document.createElement("h2");


            name.className = "name";
            name.innerText = member.name;

            // info
            const info = document.createElement("div");
            info.className = "info";

            // left column
            const left = document.createElement("div");
            left.className = "left";

            const leftData = [
                ["Gender:", member.gender],
                ["Contact:", member.contact],
                ["DOJ:", member.doj],
            ];

            leftData.forEach(item => {
                const p = document.createElement("p");

                const span = document.createElement("span");
                span.innerText = item[0];

                p.append(span, " " + item[1]);
                left.appendChild(p);
            });

            // right column
            const right = document.createElement("div");
            right.className = "right";

            const rightData = [
                ["Age:", member.age],
                ["Status:", member.status],
                ["Fees:", member.fees],
            ];

            rightData.forEach(item => {
                const p = document.createElement("p");

                const span = document.createElement("span");
                span.innerText = item[0];

                p.append(span, " " + item[1]);
                right.appendChild(p);
            });

            // close button
            const closeBtn = document.createElement("button");
            closeBtn.className = "close-btn";
            closeBtn.innerText = "Close";
            closeBtn.addEventListener("click", () => memberCard.remove());

            // assemble
            info.append(left, right);
            card.append(avatar, name, info, closeBtn);
            memberCard.appendChild(card);
            appendCard.appendChild(memberCard);

        }







        function renewMembers() {

            // main row
            const userField = document.createElement("div");
            userField.className = "userField";

            // ---------- Column 1 : Membership ID ----------
            const user1 = document.createElement("div");
            user1.className = "user";
            user1.innerHTML = `<h1>${membershipNumber}</h1>`;

            // ---------- Column 2 : Name ----------
            const user2 = document.createElement("div");
            user2.className = "user";
            user2.innerHTML = `<h1>${name}</h1>`;

            // ---------- Column 3 : Contact ----------
            const user3 = document.createElement("div");
            user3.className = "user";
            user3.innerHTML = `<h1>${dateOfJoin}</h1>`;

            // ---------- Column 4 : Fees ----------
            const user4 = document.createElement("div");
            user4.className = "user";
            user4.innerHTML = `<h1>₹ ${memberFees}</h1>`;

            // ---------- Column 5 : Status ----------
            const user5 = document.createElement("div");
            user5.className = "user";

            const statusText = document.createElement("h1");
            statusText.innerText = memberStatus; // Active / Paused
            user5.appendChild(statusText);

            // ---------- Column 6 : Actions ----------
            const user6 = document.createElement("div");
            user6.className = "user";

            const userActions = document.createElement("div");
            userActions.className = "userActions";

            const statusBtn = document.createElement("button");

            // 🔥 STATUS BASED BUTTON

            // 🔥 single source of truth
            let isActive = memberStatus === "active";

            // UI sync (INITIAL STATE)
            statusText.innerText = isActive ? "Active" : "Paused";

            statusBtn.innerHTML = isActive
                ? `<i class="ri-pause-circle-fill"></i>`
                : `<i class="ri-play-circle-fill"></i>`;

            statusBtn.title = isActive ? "Pause Member" : "Activate Member";


            // 🔁 TOGGLE LOGIC
            statusBtn.addEventListener("click", () => {

                if (isActive) {
                    // Active → Paused
                    isActive = false;

                    statusText.innerText = "Paused";
                    statusBtn.innerHTML = `<i class="ri-play-circle-fill"></i>`;
                    statusBtn.title = "Activate Member";

                    updateActiveCount(-1);

                } else {
                    // Paused → Active
                    isActive = true;

                    statusText.innerText = "Active";
                    statusBtn.innerHTML = `<i class="ri-pause-circle-fill"></i>`;
                    statusBtn.title = "Pause Member";

                    updateActiveCount(+1);
                }
            });


            userActions.appendChild(statusBtn);
            user6.appendChild(userActions);

            // ---------- Final append ----------
            userField.append(
                user1,
                user2,
                user3,
                user4,
                user5,
                user6
            );

            // 🔥 append to NEW container
            document
                .querySelector(".renewMembers-wraper")
                .appendChild(userField);
        }

        renewMembers()



    });


    // settings

    let editUserForm = document.querySelector('#editUserForm') //form

    let userProfilePic = document.querySelector('#userProfilePic') //user pic
    let userName = document.querySelector('#userName') //username

    let resetRevenue = document.querySelector('.resetRevenue')

    editUserForm.addEventListener("submit", function (o) {
        o.preventDefault()

        let editUserData = {
            editName: o.target.username.value.trim(),
            userPic: o.target.userpic.files[0]
        }

        let { editName, userPic } = editUserData

        const userPicURL = userPic ? URL.createObjectURL(userPic) : "https://i.pinimg.com/1200x/7e/a0/38/7ea038488e43e5fec504d17fedc52723.jpg";


        userName.innerHTML = editName

        userProfilePic.src = userPicURL



    })

    // resetRevenue.addEventListener('click',function(){
    //     totalRevenueValue.innerHTML = "0"
    // })



}

addMembers()



function openTabs() {

    let manageMemberTab = document.querySelector('#manageMemberTab') //manage member tab
    let manageMembers = document.querySelector('#manageMembers') // manage member content 

    let content = document.querySelector('.content') // content 
    let dashboardTab = document.querySelector('#dashboardTab') //dashboard tab 

    let renewTab = document.querySelector('#renewTab') // renew tab
    let renewContent = document.querySelector('#renewMembers') //renew content

    let settings = document.querySelector('#settings') //setting content
    let settingTab = document.querySelector('#settingTab') //setting tab

    manageMemberTab.addEventListener('click', function () {

        content.style.display = "none"
        renewContent.style.display = "none"
        settings.style.display = "none"
        manageMembers.style.display = "flex" // block

        manageMemberTab.classList.add('activeTabs')
        dashboardTab.classList.remove('activeTabs')
        renewTab.classList.remove('activeTabs')
        settingTab.classList.remove('activeTabs')


    })

    dashboardTab.addEventListener('click', function () {

        dashboardTab.classList.add('activeTabs')
        manageMemberTab.classList.remove('activeTabs')
        renewTab.classList.remove('activeTabs')
        settingTab.classList.remove('activeTabs')

        renewContent.style.display = "none"
        content.style.display = "block" //block
        manageMembers.style.display = "none"
        settings.style.display = "none"

    })

    renewTab.addEventListener('click', function () {

        settings.style.display = "none"
        content.style.display = "none"
        manageMembers.style.display = "none"
        renewContent.style.display = "flex" //block

        dashboardTab.classList.remove('activeTabs')
        manageMemberTab.classList.remove('activeTabs')
        renewTab.classList.add('activeTabs')
        settingTab.classList.remove('activeTabs')
    })

    settingTab.addEventListener('click', function () {

        settingTab.classList.add('activeTabs')
        dashboardTab.classList.remove('activeTabs')
        renewTab.classList.remove('activeTabs')
        manageMemberTab.classList.remove('activeTabs')

        content.style.display = "none"
        renewContent.style.display = "none"
        manageMembers.style.display = "none"
        settings.style.display = "flex"



    })
}



openTabs()


