$(document).ready(function () {

    $("h1").hide().fadeIn(800);

    const oldal = window.location.pathname.split("/").pop() || "index.html";
    $("#menu a").each(function () {
        if ($(this).attr("href") === oldal) {
            $(this).addClass("aktiv");
        }
    });

    const ujBekezdes = document.createElement("p");
    ujBekezdes.textContent = "© " + new Date().getFullYear() + " AutoDrive Kft. – Minden jog fenntartva.";
    ujBekezdes.style.margin = "0";
    document.getElementById("lablec").appendChild(ujBekezdes);


    $(".auto-kartya").hide().each(function (i) {
        $(this).delay(120 * i).fadeIn(500);
    });

    $("#feltetel-gomb").click(function () {
        $("#feltetelek").slideToggle(400);

        if ($(this).text() === "Bérlési feltételek mutatása") {
            $(this).text("Bérlési feltételek elrejtése");
        } else {
            $(this).text("Bérlési feltételek mutatása");
        }
    });


    if (document.getElementById("auto-tabla")) {
        const sorok = document.getElementById("auto-tabla").getElementsByTagName("tr");
        document.getElementById("auto-db").textContent = sorok.length - 1;

        const arak = document.getElementsByClassName("ar");
        let legolcsobb = arak[0];
        for (let i = 0; i < arak.length; i++) {
            const ertek = parseInt(arak[i].textContent.replace(/\D/g, ""));
            const eddigi = parseInt(legolcsobb.textContent.replace(/\D/g, ""));
            if (ertek < eddigi) {
                legolcsobb = arak[i];
            }
        }

        $("<span>")
            .text(" Legolcsóbb!")
            .addClass("kiemeles")
            .css("font-size", "12px")
            .hide()
            .appendTo(legolcsobb)
            .fadeIn(1000);
    }


    $(".kerdes").click(function () {
        $(this).next(".valasz").slideToggle(300);
    });


    if ($("#igenyles").length) {

        function hibaKiir(mezo, szoveg) {
            $(mezo).addClass("hibas");
            $("<span>")
                .addClass("hiba")
                .text(szoveg)
                .hide()
                .insertAfter(mezo)
                .fadeIn(300);
        }

        function hibaTorol(mezo) {
            $(mezo).removeClass("hibas");
            $(mezo).next(".hiba").remove();
        }

        $("#nev, #email, #datum, #uzenet").on("input change", function () {
            hibaTorol(this);
        });
        $("input[name='igeny']").change(function () {
            hibaTorol("#igeny-mezo");
        });
        $("#feltetel").change(function () {
            hibaTorol($("#feltetel").parent());
        });

        // Űrlap ellenőrzése: hiba esetén üzenet + piros keret a mezőn
        $("#igenyles").submit(function (e) {
            e.preventDefault();
            $(".hibas").removeClass("hibas");
            $(".hiba").remove();

            let hibaDb = 0;
            const nev = $("#nev").val().trim();
            const email = $("#email").val().trim();
            const igeny = $("input[name='igeny']:checked").val();
            const datum = $("#datum").val();
            const uzenet = $("#uzenet").val().trim();

            if (nev === "") {
                hibaKiir("#nev", "Add meg a neved!");
                hibaDb++;
            } else if (nev.split(/\s+/).length < 2) {
                hibaKiir("#nev", "Add meg a teljes neved (vezeték- és keresztnév)!");
                hibaDb++;
            }

            const emailMinta = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
            if (email === "") {
                hibaKiir("#email", "Add meg az e-mail címed!");
                hibaDb++;
            } else if (!emailMinta.test(email)) {
                hibaKiir("#email", "Hibás e-mail cím (pl. nev@pelda.hu)!");
                hibaDb++;
            }

            if (!igeny) {
                hibaKiir("#igeny-mezo", "Válaszd ki: kölcsönzés vagy vásárlás?");
                hibaDb++;
            }

            const ma = new Date();
            ma.setHours(0, 0, 0, 0);
            if (datum === "") {
                hibaKiir("#datum", "Válassz dátumot!");
                hibaDb++;
            } else if (new Date(datum + "T00:00:00") < ma) {
                hibaKiir("#datum", "A dátum nem lehet a mai napnál korábbi!");
                hibaDb++;
            }

            if (uzenet.length < 10) {
                hibaKiir("#uzenet", "Írj legalább 10 karaktert!");
                hibaDb++;
            }

            if (!$("#feltetel").is(":checked")) {
                hibaKiir($("#feltetel").parent(), "A feltételeket el kell fogadnod!");
                hibaDb++;
            }

            if (hibaDb === 0) {
                const szin = $("#szin").val();
                const datumSzoveg = new Date(datum + "T00:00:00").toLocaleDateString("hu-HU");

                $("#siker").html(
                    "<h3>Köszönjük, <span id='nev-kiir'></span>! Igénylésed megérkezett.</h3>" +
                    "<ul>" +
                    "<li><strong>E-mail:</strong> <span id='email-kiir'></span></li>" +
                    "<li><strong>Igény:</strong> " + igeny + "</li>" +
                    "<li><strong>Dátum:</strong> " + datumSzoveg + "</li>" +
                    "<li><strong>Kedvenc szín:</strong> <span style='display:inline-block;width:14px;height:14px;border-radius:3px;background:" + szin + "'></span> " + szin + "</li>" +
                    "<li><strong>Üzenet:</strong> <span id='uzenet-kiir'></span></li>" +
                    "</ul>" +
                    "<button type='button' class='gomb gomb-szurke' id='uj-igenyles'>Új igénylés</button>"
                );
                $("#nev-kiir").text(nev);
                $("#email-kiir").text(email);
                $("#uzenet-kiir").text(uzenet);

                $("#igenyles").slideUp(400);
                $("#siker").slideDown(600);
            }
        });

        $(document).on("click", "#uj-igenyles", function () {
            $("#igenyles")[0].reset();
            $("#siker").slideUp(400);
            $("#igenyles").slideDown(400);
        });

        $("#igenyles").on("reset", function () {
            $(".hibas").removeClass("hibas");
            $(".hiba").remove();
        });

        $("#animacio-gomb").click(function () {
            const ut = $("#urlap-doboz").width() - $("#auto-ikon").width();
            $("#auto-ikon")
                .stop(true)
                .animate({ left: ut }, 1500)
                .animate({ left: 0 }, 1500);
        });
    }
});
