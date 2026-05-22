import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Input,
  Table,
  DatePicker,
  Button,
  Typography,
  Select,
  Space,
  Tabs,
  Tooltip,
} from "antd";
import {
  DownloadOutlined,
  EditOutlined,
  FilterOutlined,
  BarChartOutlined,
  TableOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { findEmployee } from "../../../../api/employee.api";
import {
  findExtraHour,
  findExtraHourByDateRange,
  findManagerEmployeesExtraHours,
} from "../../../../api/extraHour.api";
import { findManager } from "../../../../api/manager.api";
import { columns } from "@utils/tableColumns.jsx";
import { generateXLSReport } from "@utils/generateXLSReport.js";
// import PowerBIDashboard from "./PowerBIDashboard";
import ExtraHoursDashboard from "../../extraHours/ExtraHoursDashboard/ExtraHoursDashboard";
import { useConfig } from "../../../../hooks/useConfig";
import { calculateHoursAndAmount } from "@utils/calculations";
import { AlertTriangle } from "lucide-react";
import dayjs from "dayjs";
import "./ReportInfo.scss";

const { RangePicker } = DatePicker;
const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;

export const ReportInfo = () => {
  const { isReforma2026 } = useConfig();
  const [employeeData, setEmployeeData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRange, setSelectedRange] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedManager, setSelectedManager] = useState(null);
  const [managersList, setManagersList] = useState([]);
  const [role, setRole] = useState(null);
  const [loggedInEmployeeId, setLoggedInEmployeeId] = useState(null);
  const [approvalFilter, setApprovalFilter] = useState("all");
  // const [currentUserId, setCurrentUserId] = useState(null);
  const [activeTab, setActiveTab] = useState("1");
  const navigate = useNavigate();

  const displayData = useMemo(() => {
    return filteredData.map((item) => {
      const recalc = calculateHoursAndAmount(item, isReforma2026);
      return {
        ...item,
        diurnal: recalc.diurnal,
        nocturnal: recalc.nocturnal,
        diurnalHoliday: recalc.diurnalHoliday,
        nocturnalHoliday: recalc.nocturnalHoliday,
        extrasHours: recalc.extraHours,
        totalAmount: recalc.totalAmount,
        diurnalAmount: recalc.diurnalAmount,
        nocturnalAmount: recalc.nocturnalAmount,
        diurnalHolidayAmount: recalc.diurnalHolidayAmount,
        nocturnalHolidayAmount: recalc.nocturnalHolidayAmount,
      };
    });
  }, [filteredData, isReforma2026]);

  const columnsWithCompliance = useMemo(() => {
    const result = [...columns];
    const totalHoursIndex = result.findIndex((col) => col.key === "extrasHours");

    const complianceCol = {
      title: "Cumplimiento Legal",
      key: "compliance",
      width: 250,
      align: "center",
      render: (_, record) => {
        const recordDate = dayjs(record.date);

        // Calculate daily total for this employee on this date
        const sameDayRecords = displayData.filter(
          (item) =>
            item.id === record.id &&
            dayjs(item.date).isSame(recordDate, "day")
        );
        const dailyTotal = sameDayRecords.reduce(
          (sum, item) => sum + (parseFloat(item.extrasHours) || 0),
          0
        );

        // Calculate weekly total for this employee in the same week
        const sameWeekRecords = displayData.filter(
          (item) =>
            item.id === record.id &&
            dayjs(item.date).isSame(recordDate, "week")
        );
        const weeklyTotal = sameWeekRecords.reduce(
          (sum, item) => sum + (parseFloat(item.extrasHours) || 0),
          0
        );

        const dailyExceeded = dailyTotal > 2;
        const weeklyExceeded = weeklyTotal > 12;

        return (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              alignItems: "center",
            }}
          >
            {dailyExceeded && (
              <Tooltip title={`La legislación laboral colombiana limita el trabajo suplementario a un máximo de 2 horas extras diarias. Este consultor acumuló ${dailyTotal.toFixed(1)}h hoy.`}>
                <span className="compliance-badge daily-alert animated-heartbeat">
                  <AlertTriangle size={12} style={{ marginRight: 4 }} />
                  Excede límite diario (2h)
                </span>
              </Tooltip>
            )}
            {weeklyExceeded && (
              <Tooltip title={`La legislación laboral colombiana limita el trabajo suplementario a un máximo de 12 horas extras semanales. Este consultor acumuló ${weeklyTotal.toFixed(1)}h esta semana.`}>
                <span className="compliance-badge weekly-alert animated-heartbeat">
                  <AlertTriangle size={12} style={{ marginRight: 4 }} />
                  Excede límite semanal (12h)
                </span>
              </Tooltip>
            )}
            {!dailyExceeded && !weeklyExceeded && (
              <span className="compliance-badge compliant">
                Cumple norma
              </span>
            )}
          </div>
        );
      },
    };

    if (totalHoursIndex !== -1) {
      result.splice(totalHoursIndex + 1, 0, complianceCol);
    } else {
      result.push(complianceCol);
    }

    return result;
  }, [displayData]);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    if (userRole) {
      const cleanedRole = userRole.trim().replace(/[[\]]/g, "");
      console.log("Rol del usuario almacenado:", cleanedRole);

      if (
        cleanedRole === "empleado" ||
        cleanedRole === "superusuario" ||
        cleanedRole === "manager"
      ) {
        setRole(cleanedRole);
      } else {
        console.error("Rol inválido almacenado en localStorage:", cleanedRole);
      }
    } else {
      console.log("No se encontró el rol del usuario en localStorage.");
    }

    const userId = localStorage.getItem("id");
    if (userId) {
      const numericUserId = parseInt(userId, 10);
      if (!isNaN(numericUserId)) {
        setLoggedInEmployeeId(numericUserId);
        // setCurrentUserId(numericUserId);
      } else {
        console.error(
          "ID de usuario inválido almacenado en localStorage:",
          userId,
        );
      }
    } else {
      console.log("No se encontró el ID del usuario en localStorage.");
    }

    // Load managers list for admins
    const fetchManagers = async () => {
      try {
        const managers = await findManager("all");
        if (Array.isArray(managers)) {
          setManagersList(managers);
        }
      } catch (err) {
        console.error("Error cargando managers:", err);
      }
    };
    fetchManagers();
  }, []);

  useEffect(() => {
    // Si el usuario es un empleado, cargar automáticamente sus informes
    if (role === "empleado" && loggedInEmployeeId) {
      handleSearch();
    }
  }, [role, loggedInEmployeeId, handleSearch]);

  useEffect(() => {
    if (employeeData.length > 0) {
      filterDataByApprovalStatus();
    } else {
      setFilteredData([]);
    }
  }, [employeeData, approvalFilter, filterDataByApprovalStatus]);

  const filterDataByApprovalStatus = useCallback(() => {
    switch (approvalFilter) {
      case "approved":
        setFilteredData(employeeData.filter((item) => item.approved === true));
        break;
      case "pending":
        setFilteredData(employeeData.filter((item) => item.approved === false));
        break;
      default: // "all"
        setFilteredData(employeeData);
        break;
    }
  }, [employeeData, approvalFilter]);

  const calculateTotalExtraHours = (extraHour) => {
    return (
      parseFloat(extraHour.diurnal || 0) +
      parseFloat(extraHour.nocturnal || 0) +
      parseFloat(extraHour.diurnalHoliday || 0) +
      parseFloat(extraHour.nocturnalHoliday || 0)
    );
  };

  const handleSearch = useCallback(async () => {
    if (role === "empleado" && selectedRange.length === 2) {
      setError("No tienes permiso para buscar por rango de fechas.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      let employee = {};
      let extraHours = [];

      if (role === "empleado") {
        // Si el usuario es un empleado, usar su ID almacenado en loggedInEmployeeId
        if (!loggedInEmployeeId) {
          throw new Error("No se encontró el ID del empleado logueado.");
        }
        employee = await findEmployee(loggedInEmployeeId);
        extraHours = await findExtraHour(loggedInEmployeeId, "id");
      } else if (role === "manager" && selectedRange.length === 2) {
        const [startDate, endDate] = selectedRange;
        extraHours = await findManagerEmployeesExtraHours(
          startDate.format("YYYY-MM-DD"),
          endDate.format("YYYY-MM-DD"),
        );
      } else if (searchValue) {
        const numericIdOrRegistry = parseInt(searchValue, 10);
        employee = await findEmployee(numericIdOrRegistry);

        extraHours = await findExtraHour(numericIdOrRegistry, "id");
        if (!extraHours.length) {
          extraHours = await findExtraHour(numericIdOrRegistry, "registry");
        }
        // setCurrentUserId(numericIdOrRegistry);
      } else if (selectedRange.length === 2) {
        // Búsqueda por rango de fechas para superusuario
        const [startDate, endDate] = selectedRange;
        extraHours = await findExtraHourByDateRange(
          startDate.format("YYYY-MM-DD"),
          endDate.format("YYYY-MM-DD"),
        );
        
        // Filter by Manager if selected (extraHours includes employee object with manager_id)
        if (selectedManager && Array.isArray(extraHours)) {
          extraHours = extraHours.filter(eh => eh.employee && eh.employee.manager_id == selectedManager);
        }
      } else {
        setError("No tienes permiso para buscar por rango de fechas o faltan criterios.");
        setEmployeeData([]);
        setFilteredData([]);
        setLoading(false);
        return;
      }

      // Ensure extraHours is an array before processing
      if (!Array.isArray(extraHours)) {
        extraHours = extraHours ? [extraHours] : [];
      }

      if (extraHours.length > 0) {
        if (
          role === "manager" ||
          (role === "superusuario" && selectedRange.length === 2)
        ) {
          const processedData = extraHours.map((extraHour) => ({
            ...extraHour,
            extrasHours: calculateTotalExtraHours(extraHour),
          }));
          setEmployeeData(processedData);
        } else {
          const processedData = extraHours.map((extraHour) => ({
            ...employee,
            ...extraHour,
            extrasHours: calculateTotalExtraHours(extraHour),
          }));
          setEmployeeData(processedData);
        }
      } else {
        setError(
          "No se encontraron datos para los criterios de búsqueda proporcionados.",
        );
        setEmployeeData([]);
        setFilteredData([]);
      }
    } catch (error) {
      console.error(error);
      setError("Error al buscar los datos. Por favor, intente nuevamente.");
      setEmployeeData([]);
      setFilteredData([]);
    } finally {
      setLoading(false);
    }
  }, [role, selectedRange, loggedInEmployeeId, searchValue, selectedManager]);

  const handleExport = async () => {
    try {
      const xlsBuffer = await generateXLSReport(filteredData, approvalFilter);
      const blob = new Blob([xlsBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);

      // Nombre del archivo que indica el filtro aplicado
      const dateStr = new Date().toISOString().split("T")[0];
      const approvalText =
        approvalFilter === "approved"
          ? "Aprobados"
          : approvalFilter === "pending"
            ? "Pendientes"
            : "Todos";
      link.download = `Horas_Extras_${approvalText}_${dateStr}.xlsx`;

      link.click();
    } catch (error) {
      console.error("Error generating XLS file:", error);
    }
  };

  const handleNavigateToManage = () => {
    navigate("/ManagementExtraHour");
  };

  return (
    <div className="ReportInfo report-component">
      <div className="component-header">
        <Title level={2}>Consulta de Horas Extras</Title>
      </div>

      <div className="actions-bar">
        <div className="filters-container">
          <div className="search-container">
            {role !== "empleado" && (
              <Input
                placeholder="Ingrese ID del empleado"
                onChange={(e) => setSearchValue(e.target.value)}
                value={searchValue}
                prefix={
                  <UserOutlined style={{ color: "#e0e6ed", fontSize: 18 }} />
                }
                className="employee-search-input"
                onPressEnter={handleSearch}
              />
            )}
          </div>

          <div className="range-picker-container">
            {role !== "empleado" && (
              <RangePicker onChange={(dates) => setSelectedRange(dates)} />
            )}
            
            {role === "superusuario" && (
              <Select
                placeholder="Filtrar por Manager"
                allowClear
                style={{ width: 200 }}
                onChange={setSelectedManager}
                value={selectedManager}
              >
                {managersList.map(mgr => (
                  <Option key={mgr.manager_id} value={mgr.manager_id}>
                    {mgr.manager_name}
                  </Option>
                ))}
              </Select>
            )}

            {role !== "empleado" && (
              <Button
                type="primary"
                onClick={handleSearch}
                className="search-button"
              >
                Buscar
              </Button>
            )}
          </div>
        </div>

        {employeeData.length > 0 && (
          <div className="approval-filter">
            <Space>
              <Text strong>Filtrar por estado:</Text>
              <Select
                value={approvalFilter}
                onChange={setApprovalFilter}
                style={{ width: 150 }}
              >
                <Option value="all">Todos</Option>
                <Option value="approved">Aprobados</Option>
                <Option value="pending">Pendientes</Option>
              </Select>
              <Button
                type="primary"
                icon={<FilterOutlined />}
                onClick={filterDataByApprovalStatus}
              >
                Aplicar
              </Button>
            </Space>
          </div>
        )}

        <div className="action-buttons">
          {filteredData.length > 0 && (
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleExport}
              className="export-button"
            >
              Exportar a Excel
            </Button>
          )}

          {(role === "manager" || role === "superusuario") && (
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={handleNavigateToManage}
              className="manage-button"
            >
              Gestionar Horas Extras
            </Button>
          )}
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {loading && <p>Cargando datos...</p>}

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        className="report-tabs"
      >
        <TabPane
          tab={
            <span>
              <TableOutlined /> Vista Tabla
            </span>
          }
          key="1"
        >
          {filteredData.length > 0 && (
            <div className="extra-hours-info">
              <Title level={3}>
                Registros de Horas Extras
                {approvalFilter === "approved"
                  ? " - Aprobados"
                  : approvalFilter === "pending"
                    ? " - Pendientes"
                    : ""}
                <Text
                  type="secondary"
                  style={{ fontSize: "14px", marginLeft: "8px" }}
                >
                  ({filteredData.length} registros)
                </Text>
              </Title>
              <Table
                columns={columnsWithCompliance}
                dataSource={displayData}
                rowKey="registry"
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100"],
                }}
                scroll={{
                  x: 1200,
                  y: 800,
                }}
                rowClassName={(record) =>
                  record.approved ? "table-row-approved" : "table-row-pending"
                }
                summary={(pageData) => {
                  // Calcular totales de la página actual
                  const totalDiurnal = pageData.reduce(
                    (sum, { diurnal }) => sum + parseFloat(diurnal || 0),
                    0,
                  );
                  const totalNocturnal = pageData.reduce(
                    (sum, { nocturnal }) => sum + parseFloat(nocturnal || 0),
                    0,
                  );
                  const totalDiurnalHoliday = pageData.reduce(
                    (sum, { diurnalHoliday }) =>
                      sum + parseFloat(diurnalHoliday || 0),
                    0,
                  );
                  const totalNocturnalHoliday = pageData.reduce(
                    (sum, { nocturnalHoliday }) =>
                      sum + parseFloat(nocturnalHoliday || 0),
                    0,
                  );
                  const totalExtraHours = pageData.reduce(
                    (sum, { extrasHours }) =>
                      sum + parseFloat(extrasHours || 0),
                    0,
                  );

                  return (
                    <>
                      <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={4}>
                          <strong>Total Página Actual:</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={6}>
                          <strong>{totalDiurnal.toFixed(1)}</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={7}>
                          <strong>{totalNocturnal.toFixed(1)}</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={8}>
                          <strong>{totalDiurnalHoliday.toFixed(1)}</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={9}>
                          <strong>{totalNocturnalHoliday.toFixed(1)}</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={10}>
                          <strong>{totalExtraHours.toFixed(1)}</strong>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell
                          index={11}
                          colSpan={3}
                        ></Table.Summary.Cell>
                      </Table.Summary.Row>
                    </>
                  );
                }}
              />
            </div>
          )}

          {filteredData.length === 0 && employeeData.length > 0 && (
            <div className="no-results">
              <Text>
                No hay registros que coincidan con el filtro seleccionado.
              </Text>
            </div>
          )}
        </TabPane>

        <TabPane
          tab={
            <span>
              <BarChartOutlined /> Dashboard
            </span>
          }
          key="2"
        >
          {/* <PowerBIDashboard userId={currentUserId} /> */}
          <ExtraHoursDashboard data={displayData} />
        </TabPane>
      </Tabs>
    </div>
  );
};
