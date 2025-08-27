var webSiteNameInput = document.getElementById('webSiteNameInput');
var webSiteUrlInput = document.getElementById('webSiteUrlInput');
var tableBody = document.getElementById('tableBody');
var currentIndex;




if (localStorage.getItem('list')) {
    var webSite = JSON.parse(localStorage.getItem('list'));
    displayWebSite();
} else {
    webSite = [];
}
/*********add function******/

function addWebsite() {
    var site = {
        siteName: webSiteNameInput.value,
        siteUrl: webSiteUrlInput.value
    }
    webSite.push(site);
    localStorage.setItem('list', JSON.stringify(webSite));
    displayWebSite();
}



function displayWebSite() {
    var box = '';

    for (i = 0; i < webSite.length; i++) {

        box += `<tbody>
                    <tr>
                        <td class="text-center">${i + 1} </td>
                        <td class="text-center">${webSite[i].siteName} </td>
                        <td class="text-center"><button class="btn btn-visit"><i class="fa-solid fa-eye me-2 text-white"></i><a href="${webSite[i].siteUrl}" class="text-decoration-none text-white" target="_blank" >Visit</a></button> </td>
                        <td class="text-center" onclick="deleteWebSite( ${i} )"><button class="btn btn-danger"> <i class="fa-solid fa-trash-can me-1"></i> Delete</button></td>
                    </tr>
                </tbody>`
    }
    tableBody.innerHTML = box;
}



function deleteWebSite(index) {
currentIndex = index
    console.log('helloo');
    webSite.splice(index, 1)
    localStorage.setItem('list', JSON.stringify(webSite));
    displayWebSite();
}