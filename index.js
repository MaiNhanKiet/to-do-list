document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault(); //chặn sự kiện reset trang của submit
    // lấy giá trị từ ô input
    let name = document.querySelector("#name").value;
    // tạo object item
    let item = {
        id: new Date().toISOString(),
        name: name.trim(),
    };
    // hiển thị lên UI dưới dạng div
    addItemToUI(item); //hàm nhận item và hiển thị lên UI
    document.querySelector("#name").value = "";
    // lưu lại nó vào LocalStorage
    addItemToLS(item); //hàm sẽ lưu item vào ls
});

                 // ({name, id}) => { du học sinh hàn quốc
const addItemToUI = (item) => {
    const {name, id} = item; //destructuring
    let newCard = document.createElement("div");
    newCard.className = "border rounded d-flex justify-content-between align-items-center p-2 mb-3";
    newCard.innerHTML = `
        <span>${name}</span>
        <button data-id="${id}" class="btn btn-danger btn-small btn-remove">Remove</button>
    `;
    document.querySelector(".list").appendChild(newCard);
};
// getList: lấy danh sách item từ LS xuống và biến thành mảng
const getList = () => {
    return JSON.parse(localStorage.getItem("list")) || [];
};
// hàm nhận vào item và lưu item vào LS
const addItemToLS = (item) => {
    let list = getList(); //lấy danh sách từ LS, có thể là []
    list.push(item); // nhét item vào list
    // lưu list lên lại ls
    localStorage.setItem("list", JSON.stringify(list));
};

// hàm hiển thị item trong list mỗi lần reset trang
const init = () => {
    let list = getList();
    list.forEach((item) => {
        addItemToUI(item);
    });
};
init();

// nếu thẻ script ở trên head - mấy thg kh học bài bản
// document.addEventListener("DOMContentLoaded", () => {
//     init();
// });
// đợi DOM load xong rồi chạy init();

// làm chức năng xóa từng item
document.querySelector(".list").addEventListener("click", (event) => {
    if(event.target.classList.contains("btn-remove")) {
        let nameItem = event.target.previousElementSibling.textContent;
        let isConfirmed = confirm(`Bạn có chắc là muốn xóa item: ${nameItem} không ?`);
        if(isConfirmed){
            // xóa ui
            event.target.parentElement.remove();
            // xóa localStorage
            let idRomve = event.target.dataset.id; // lấy id của thằng cần xóa
            removeItemFromLS(idRomve);//xóa item trên LS
        }
    }
});

// hàm nhận vào id cần xóa thu được từ nút đã nhắn, tìm và xóa
const removeItemFromLS = (idRomve) => {
    let list = getList();
    list = list.filter((item) => item.id != idRomve);
    localStorage.setItem("list", JSON.stringify(list)); // lưu lên lại LS
};

// xóa hết
document.querySelector("#btn-remove-all").addEventListener("click", () => {
    let isConfirmed = confirm(`Bạn có chắc là muốn xóa tất cả item không ?`);
    if(isConfirmed) {
        // xóa ui
        document.querySelector(".list").innerHTML = "";
        // xóa LS
        localStorage.removeItem("list");
    }
});

// chức năng filter
document.querySelector("#filter").addEventListener("keyup", (event) => {
    let inputValue = event.target.value;
    let list = getList();   
    list.filter((item) => item.name.includes(inputValue));
    // xóa ui cũ
    document.querySelector(".list").innerHTML = "";
    // thêm danh sách mới    
    list.forEach((item) => {
        addItemToUI(item);
    });
});