const links = document.querySelectorAll(".nav-link");

links.forEach((link) => {
  link.onclick = () => {
    links.forEach((l) => {
      l.classList.remove("active");
    });
    link.classList.add("active");
  };
});

function booking(id) {
  let modal = document.getElementById(id);
  console.log(id);
  modal.innerHTML = ` <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h4 class="modal-title text-success" id="exampleModalLabel">Done</h4>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body text-center">
             <i class="fa-solid fa-check bg-success text-light p-3 fs-1" style="border-radius: 50%;"></i>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-success" data-bs-dismiss="modal" onclick='done(${id})'>done</button>
        </div>
      </div>
    </div> `;
}

function done(modal) {
  console.log(modal.id);
  if (modal.id == "quickBookingModal") {
    modal.innerHTML = `
          <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h4 class="modal-title text-primary" id="exampleModalLabel">Quick Booking</h4>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form>
            <div class="mb-3">
              <label for="user-input" class="col-form-label">Number of Guests :</label>
              <input type="number" class="form-control" id="number" value="2">
            </div>
            <div class="mb-3">
              <label for="password-input" class="col-form-label">Booking Date:</label>
              <input type="date" class="form-control" id="password-input" value="2025-04-25">
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          <button type="button" class="btn btn-primary" onclick="booking('quickBookingModal')">booking</button>
        </div>
      </div>
    </div>`;
  } else {
    modal.innerHTML = `
    <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h4 class="modal-title text-primary" id="exampleModalLabel">
              Quick Booking
            </h4>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form>
              <div class="mb-3">
                <label for="user-input" class="col-form-label"
                  >Guest Name :</label
                >
                <input
                  type="text"
                  class="form-control"
                  id="number"
                  value="mohammed"
                />
              </div>
              <div class="mb-3">
                <label for="user-input" class="col-form-label"
                  >Number of Guests :</label
                >
                <input
                  type="number"
                  class="form-control"
                  id="number"
                  value="2"
                />
              <div class="mb-3">
                <label for="user-input" class="col-form-label"
                  >Nationality :</label
                >
                <input
                  type="text"
                  class="form-control"
                  id="number"
                  value="2"
                />
              </div>
              <div class="mb-3">
                <label for="password-input" class="col-form-label"
                  >Booking Date:</label
                >
                <input
                  type="date"
                  class="form-control"
                  id="password-input"
                  value="2025-04-25"
                />
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
            <button
              type="button"
              class="btn btn-primary"
              onclick="booking('BookingModal')"
            >
              booking
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
