$(document).ready(function () {

    $("h1").hide().fadeIn(800);

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    $("#menu a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }
    });

    const newParagraph = document.createElement("p");
    newParagraph.textContent = "© " + new Date().getFullYear() + " AutoDrive Kft. – Minden jog fenntartva.";
    newParagraph.style.margin = "0";
    document.getElementById("footer").appendChild(newParagraph);


    $(".car-card").hide().each(function (i) {
        $(this).delay(120 * i).fadeIn(500);
    });

    $("#terms-btn").click(function () {
        $("#terms").slideToggle(400);

        if ($(this).text() === "Bérlési feltételek mutatása") {
            $(this).text("Bérlési feltételek elrejtése");
        } else {
            $(this).text("Bérlési feltételek mutatása");
        }
    });


    if (document.getElementById("car-table")) {
        const rows = document.getElementById("car-table").getElementsByTagName("tr");
        document.getElementById("car-count").textContent = rows.length - 1;

        const prices = document.getElementsByClassName("price");
        let cheapest = prices[0];
        for (let i = 0; i < prices.length; i++) {
            const value = parseInt(prices[i].textContent.replace(/\D/g, ""));
            const lowestSoFar = parseInt(cheapest.textContent.replace(/\D/g, ""));
            if (value < lowestSoFar) {
                cheapest = prices[i];
            }
        }

        $("<span>")
            .text(" Legolcsóbb!")
            .addClass("highlight")
            .css("font-size", "12px")
            .hide()
            .appendTo(cheapest)
            .fadeIn(1000);
    }


    $(".question").click(function () {
        $(this).next(".answer").slideToggle(300);
    });


    if ($("#request-form").length) {

        function showError(field, message) {
            $(field).addClass("invalid");
            $("<span>")
                .addClass("error")
                .text(message)
                .hide()
                .insertAfter(field)
                .fadeIn(300);
        }

        function clearError(field) {
            $(field).removeClass("invalid");
            $(field).next(".error").remove();
        }

        $("#name, #email, #date, #message").on("input change", function () {
            clearError(this);
        });
        $("input[name='request-type']").change(function () {
            clearError("#request-type-field");
        });
        $("#accept-terms").change(function () {
            clearError($("#accept-terms").parent());
        });

        // Űrlap ellenőrzése: hiba esetén üzenet + piros keret a mezőn
        $("#request-form").submit(function (e) {
            e.preventDefault();
            $(".invalid").removeClass("invalid");
            $(".error").remove();

            let errorCount = 0;
            const name = $("#name").val().trim();
            const email = $("#email").val().trim();
            const requestType = $("input[name='request-type']:checked").val();
            const date = $("#date").val();
            const message = $("#message").val().trim();

            if (name === "") {
                showError("#name", "Add meg a neved!");
                errorCount++;
            } else if (name.split(/\s+/).length < 2) {
                showError("#name", "Add meg a teljes neved (vezeték- és keresztnév)!");
                errorCount++;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
            if (email === "") {
                showError("#email", "Add meg az e-mail címed!");
                errorCount++;
            } else if (!emailPattern.test(email)) {
                showError("#email", "Hibás e-mail cím (pl. nev@pelda.hu)!");
                errorCount++;
            }

            if (!requestType) {
                showError("#request-type-field", "Válaszd ki: kölcsönzés vagy vásárlás?");
                errorCount++;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (date === "") {
                showError("#date", "Válassz dátumot!");
                errorCount++;
            } else if (new Date(date + "T00:00:00") < today) {
                showError("#date", "A dátum nem lehet a mai napnál korábbi!");
                errorCount++;
            }

            if (message.length < 10) {
                showError("#message", "Írj legalább 10 karaktert!");
                errorCount++;
            }

            if (!$("#accept-terms").is(":checked")) {
                showError($("#accept-terms").parent(), "A feltételeket el kell fogadnod!");
                errorCount++;
            }

            if (errorCount === 0) {
                const color = $("#color").val();
                const dateText = new Date(date + "T00:00:00").toLocaleDateString("hu-HU");

                $("#success").html(
                    "<h3>Köszönjük, <span id='name-output'></span>! Igénylésed megérkezett.</h3>" +
                    "<ul>" +
                    "<li><strong>E-mail:</strong> <span id='email-output'></span></li>" +
                    "<li><strong>Igény:</strong> " + requestType + "</li>" +
                    "<li><strong>Dátum:</strong> " + dateText + "</li>" +
                    "<li><strong>Kedvenc szín:</strong> <span style='display:inline-block;width:14px;height:14px;border-radius:3px;background:" + color + "'></span> " + color + "</li>" +
                    "<li><strong>Üzenet:</strong> <span id='message-output'></span></li>" +
                    "</ul>" +
                    "<button type='button' class='btn btn-gray' id='new-request-btn'>Új igénylés</button>"
                );
                $("#name-output").text(name);
                $("#email-output").text(email);
                $("#message-output").text(message);

                $("#request-form").slideUp(400);
                $("#success").slideDown(600);
            }
        });

        $(document).on("click", "#new-request-btn", function () {
            $("#request-form")[0].reset();
            $("#success").slideUp(400);
            $("#request-form").slideDown(400);
        });

        $("#request-form").on("reset", function () {
            $(".invalid").removeClass("invalid");
            $(".error").remove();
        });

        $("#animation-btn").click(function () {
            const distance = $("#form-box").width() - $("#car-icon").width();
            $("#car-icon")
                .stop(true)
                .animate({ left: distance }, 1500)
                .animate({ left: 0 }, 1500);
        });
    }
});
