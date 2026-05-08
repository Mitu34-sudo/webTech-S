$(document).ready(function(){

    loadBooks();

});

function addBook(){

    let title = $("#title").val();
    let author = $("#author").val();
    let category = $("#category").val();
    let status = $("#status").val();

    $.ajax({

        url: "../ajax/handler.php",

        type: "POST",

        data: {

            action: "add",
            title: title,
            author: author,
            category: category,
            status: status
        },

        success: function(){

            alert("Book Added");

            loadBooks();
        }

    });
}

function loadBooks(){

    $.ajax({

        url: "../ajax/handler.php",

        type: "POST",

        data: {

            action: "fetch"
        },

        success: function(data){

            $("#bookData").html(data);
        }

    });
}

function deleteBook(id){

    $.ajax({

        url: "../ajax/handler.php",

        type: "POST",

        data: {

            action: "delete",
            id: id
        },

        success: function(){

            alert("Deleted");

            loadBooks();
        }

    });
}