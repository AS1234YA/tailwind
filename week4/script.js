* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f6fb;
    color: #333;
}

.dashboard {
    display: flex;
    min-height: 100vh;
}

/* Sidebar */

.sidebar {
    width: 240px;
    background: #172554;
    color: white;
    padding: 25px 20px;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
}

.logo {
    margin-bottom: 40px;
}

.logo span {
    color: #60a5fa;
}

.menu {
    list-style: none;
}

.menu li {
    padding: 15px;
    margin-bottom: 10px;
    border-radius: 8px;
    cursor: pointer;
    transition: 0.3s;
}

.menu li:hover,
.menu li.active {
    background: #2563eb;
    transform: translateX(5px);
}

.logout {
    margin-top: auto;
    padding: 15px;
    cursor: pointer;
}

/* Main */

.main {
    flex: 1;
    min-width: 0;
    padding: 25px;
}

/* Header */

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 30px;
}

.header-right {
    display: flex;
    align-items: center;
    gap: 20px;
}

.header input {
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    outline: none;
}

.notification {
    font-size: 22px;
    cursor: pointer;
}

.profile {
    display: flex;
    align-items: center;
    gap: 10px;
}

.profile img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
}

.menu-btn {
    display: none;
    border: none;
    background: #2563eb;
    color: white;
    padding: 10px;
    border-radius: 6px;
    cursor: pointer;
}

/* Welcome */

.welcome {
    margin-bottom: 25px;
}

.welcome p {
    color: #777;
    margin-top: 8px;
}

/* Cards */

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 25px;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
    transition: 0.3s;
    animation: fadeIn 0.8s ease;
}

.card:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}

.card-icon {
    font-size: 30px;
    margin-bottom: 15px;
}

.card h3 {
    color: #777;
    font-size: 15px;
    margin-bottom: 10px;
}

.card h2 {
    font-size: 25px;
    margin-bottom: 10px;
}

.green {
    color: #16a34a;
    font-size: 13px;
}

/* Statistics */

.statistics {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    margin-bottom: 25px;
}

.box {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
}

.box h3 {
    margin-bottom: 25px;
}

/* Chart */

.chart-bars {
    height: 220px;
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    gap: 15px;
    border-bottom: 1px solid #ddd;
}

.chart-bars div {
    height: var(--height);
    width: 35px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    position: relative;
    background: #3b82f6;
    border-radius: 6px 6px 0 0;
    animation: grow 1s ease;
}

.chart-bars small {
    position: absolute;
    bottom: -25px;
    color: #777;
}

.chart-bars div:hover {
    background: #172554;
}

/* Activity */

.activity-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
}

.activity-item span {
    font-size: 25px;
}

.activity-item h4 {
    font-size: 14px;
}

.activity-item p {
    font-size: 12px;
    color: #888;
    margin-top: 5px;
}

/* Table */

.transactions {
    margin-bottom: 25px;
}

.table-container {
    width: 100%;
    overflow-x: auto;
}

table {
    width: 100%;
    min-width: 600px;
    border-collapse: collapse;
}

th, td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #eee;
}

th {
    background: #f8fafc;
}

.success {
    color: #16a34a;
    background: #dcfce7;
    padding: 6px 10px;
    border-radius: 5px;
}

.pending {
    color: #d97706;
    background: #fef3c7;
    padding: 6px 10px;
    border-radius: 5px;
}

.cancelled {
    color: #dc2626;
    background: #fee2e2;
    padding: 6px 10px;
    border-radius: 5px;
}

/* Footer */

footer {
    text-align: center;
    color: #777;
    padding: 20px;
}

/* Animation */

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes grow {
    from {
        height: 0;
    }

    to {
        height: var(--height);
    }
}

/* Tablet */

@media (max-width: 992px) {

    .sidebar {
        width: 200px;
    }

    .statistics {
        grid-template-columns: 1fr;
    }

}

/* Mobile */

@media (max-width: 768px) {

    .sidebar {
        position: fixed;
        left: -250px;
        top: 0;
        bottom: 0;
        z-index: 1000;
        width: 240px;
        transition: 0.3s;
    }

    .sidebar.show {
        left: 0;
    }

    .main {
        width: 100%;
        padding: 15px;
    }

    .menu-btn {
        display: block;
    }

    .header {
        flex-wrap: wrap;
    }

    .header-right {
        width: 100%;
        justify-content: space-between;
        gap: 10px;
    }

    .header input {
        width: 55%;
    }

    .cards {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    .card {
        padding: 18px;
    }

}

/* Small Mobile */

@media (max-width: 480px) {

    .cards {
        grid-template-columns: 1fr;
    }

    .header h2 {
        font-size: 20px;
    }

    .profile span {
        display: none;
    }

    .box {
        padding: 15px;
    }

}