import { useState, useEffect } from "react";
import {
  Tabs,
  Form,
  Input,
  Button,
  Table,
  Modal,
  message,
  Select,
  InputNumber,
  Space,
  Tooltip,
  Popconfirm,
} from "antd";
import { 
  UserPlus, 
  Edit3, 
  Trash2, 
  Save, 
  X, 
  ShieldCheck, 
  Briefcase,
  Users as UsersIcon,
  Plus
} from "lucide-react";
import {
  addEmployee,
  findEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../../../api/employee.api";
import { changePasswordAdmin } from "../../../../api/user.api";
import "./EmployeeManagement.scss";

const { TabPane } = Tabs;
const { Search } = Input;

const EmployeeManagement = () => {
  const [activeTab, setActiveTab] = useState("1");
  const [newEmployeeForm] = Form.useForm();
  const [editForm] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const watchedName = Form.useWatch("name", newEmployeeForm);
  useEffect(() => {
    if (watchedName !== undefined) {
      newEmployeeForm.setFieldsValue({
        email: generateEmail(watchedName || ""),
      });
    }
  }, [watchedName, newEmployeeForm]);

  const generateEmail = (name) => {
    return name ? `${name.toLowerCase().replace(/ /g, ".")}@empresa.com` : "";
  };

  const handleAddEmployee = async (values) => {
    setLoading(true);

    try {
      await addEmployee({
        ...values,
        email: generateEmail(values.name),
      });

      message.success("Empleado agregado exitosamente");
      newEmployeeForm.resetFields();
    } catch (error) {
      message.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value) => {
    setSearchValue(value);
    if (!value) {
      setEmployees([]);
      return;
    }
    setLoading(true);
    try {
      const employee = await findEmployee(value);
      setEmployees(employee ? [employee] : []);
      if (!employee) {
        message.info("No se encontraron resultados");
      }
    } catch (error) {
      message.error("Error al buscar empleado");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const showEditModal = (employee) => {
    setSelectedEmployee(employee);
    editForm.setFieldsValue({
      name: employee.name,
      position: employee.position,
      salary: employee.salary,
      manager_id: employee.manager?.id,
      role: employee.role,
    });
    setEditModalOpen(true);
  };

  const handleEdit = async (values) => {
    setLoading(true);
    try {
      await updateEmployee(selectedEmployee.id, values);

      if (values.newPassword) {
        await changePasswordAdmin(
          selectedEmployee.id,
          values.newPassword,
        );
      }

      message.success("Empleado actualizado correctamente");
      setEditModalOpen(false);
      handleSearch(searchValue); // Refresh data
    } catch (error) {
      message.error("Error al actualizar el empleado");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (employeeId) => {
    setLoading(true);
    try {
      await deleteEmployee(employeeId);
      message.success("Empleado eliminado correctamente");
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== employeeId),
      );
    } catch (error) {
      message.error("Error al eliminar el empleado");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Identificación",
      dataIndex: "id",
      key: "id",
      sorter: (a, b) => a.id - b.id,
      render: (id) => <span style={{ fontWeight: 700, color: 'var(--synaptica-gold)' }}>#{id}</span>
    },
    {
      title: "Nombre Completo",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name) => <span style={{ fontWeight: 600 }}>{name}</span>
    },
    {
      title: "Cargo / Posición",
      dataIndex: "position",
      key: "position",
      render: (pos) => (
        <Space size="small">
          <Briefcase size={14} style={{ color: '#14b8a6' }} />
          <span>{pos}</span>
        </Space>
      )
    },
    {
      title: "Salario Mensual",
      dataIndex: "salary",
      key: "salary",
      sorter: (a, b) => a.salary - b.salary,
      render: (salary) => (
        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
          ${Number(salary).toLocaleString()}
        </span>
      ),
    },
    {
      title: "Supervisor",
      dataIndex: ["manager", "name"],
      key: "manager_name",
      render: (manager) => manager || <span style={{ opacity: 0.5, fontStyle: 'italic' }}>N/A</span>
    },
    {
      title: "Acciones",
      key: "actions",
      render: (_, employee) => (
        <Space>
          <Tooltip title="Editar Datos">
            <Button
              icon={<Edit3 size={16} />}
              onClick={() => showEditModal(employee)}
              type="primary"
              size="small"
            />
          </Tooltip>
          <Tooltip title="Eliminar Registro">
            <Popconfirm
              title="¿Confirmar eliminación?"
              description="Esta acción eliminará permanentemente al empleado del sistema."
              onConfirm={() => handleDelete(employee.id)}
              okText="Eliminar"
              cancelText="Cancelar"
              okButtonProps={{ danger: true }}
            >
              <Button icon={<Trash2 size={16} />} danger size="small" />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="employee-management">
      <Tabs activeKey={activeTab} onChange={setActiveTab} animated={{ inkBar: true, tabPane: true }}>
        <TabPane 
          tab={
            <Space>
              <UserPlus size={18} />
              <span>Nuevo Registro</span>
            </Space>
          } 
          key="1"
        >
          <div className="add-employee-form">
            <Form
              form={newEmployeeForm}
              layout="vertical"
              onFinish={handleAddEmployee}
              requiredMark={false}
            >
              <div className="form-columns">
                <div className="form-column">
                  <Form.Item
                    label="Número de Identificación (ID)"
                    name="id"
                    rules={[{ required: true, message: "Ingrese el ID" }]}
                  >
                    <InputNumber min={1} style={{ width: "100%" }} placeholder="Ej: 102030" />
                  </Form.Item>

                  <Form.Item
                    label="Nombre Completo"
                    name="name"
                    rules={[{ required: true, message: "Ingrese el nombre" }]}
                  >
                    <Input placeholder="Nombre y Apellidos" />
                  </Form.Item>

                  <Form.Item
                    label="Cargo"
                    name="position"
                    rules={[{ required: true, message: "Ingrese el cargo" }]}
                  >
                    <Input placeholder="Ej: Analista de Datos" />
                  </Form.Item>

                  <Form.Item label="Correo Corporativo (Auto)" name="email">
                    <Input
                      readOnly
                      style={{ cursor: "default", background: "var(--form-disabled-bg, #f5f5f5)" }}
                      placeholder="Se genera automáticamente del nombre"
                    />
                  </Form.Item>
                </div>

                <div className="form-column">
                  <Form.Item
                    label="Salario Base"
                    name="salary"
                    rules={[{ required: true, message: "Ingrese el salario" }]}
                  >
                    <InputNumber
                      formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                      parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                      style={{ width: "100%" }}
                      min={1}
                      placeholder="0.00"
                    />
                  </Form.Item>

                  <Form.Item
                    label="ID del Manager / Supervisor"
                    name="manager_id"
                    rules={[{ required: true, message: "Ingrese el ID del manager" }]}
                  >
                    <InputNumber min={1} style={{ width: "100%" }} placeholder="ID de supervisor" />
                  </Form.Item>

                  <Form.Item
                    label="Nivel de Acceso (Rol)"
                    name="role"
                    rules={[{ required: true, message: "Seleccione un rol" }]}
                  >
                    <Select placeholder="Seleccione el nivel">
                      <Select.Option value="manager">Manager</Select.Option>
                      <Select.Option value="empleado">Empleado</Select.Option>
                      <Select.Option value="superusuario">Superusuario</Select.Option>
                    </Select>
                  </Form.Item>
                </div>
              </div>

              <Form.Item className="submit-button-container">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                >
                  <Plus size={18} />
                  <span>Agregar Empleado</span>
                </Button>
              </Form.Item>
            </Form>
          </div>
        </TabPane>

        <TabPane 
          tab={
            <Space>
              <UsersIcon size={18} />
              <span>Directorio Activo</span>
            </Space>
          } 
          key="2"
        >
          <div className="manage-employees">
            <div className="search-container">
              <Search
                placeholder="Buscar por ID de empleado..."
                onSearch={handleSearch}
                enterButton="Buscar"
                loading={loading}
                allowClear
              />
            </div>

            <div className="employee-table">
              <Table
                columns={columns}
                dataSource={employees}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
                locale={{
                  emptyText: searchValue
                    ? "No se encontraron resultados para este ID"
                    : "Utilice el buscador superior para consultar el directorio",
                }}
              />
            </div>
          </div>
        </TabPane>
      </Tabs>

      {/* Edit Modal */}
      <Modal
        title={
          <Space>
            <ShieldCheck size={22} />
            <span>Actualizar Perfil de Empleado</span>
          </Space>
        }
        open={isEditModalOpen}
        onCancel={() => setEditModalOpen(false)}
        footer={null}
        width={600}
        centered
      >
        <Form form={editForm} onFinish={handleEdit} layout="vertical" requiredMark={false}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Form.Item
              name="name"
              label="Nombre Completo"
              rules={[{ required: true, message: "Requerido" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="position"
              label="Cargo"
              rules={[{ required: true, message: "Requerido" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="salary"
              label="Salario"
              rules={[{ required: true, message: "Requerido" }]}
            >
              <InputNumber
                formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                style={{ width: "100%" }}
                min={1}
              />
            </Form.Item>

            <Form.Item
              name="manager_id"
              label="ID Supervisor"
              rules={[{ required: true, message: "Requerido" }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item
              name="role"
              label="Nivel de Acceso"
              rules={[{ required: true, message: "Requerido" }]}
            >
              <Select>
                <Select.Option value="manager">Manager</Select.Option>
                <Select.Option value="empleado">Empleado</Select.Option>
                <Select.Option value="superusuario">Superusuario</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="newPassword" label="Reiniciar Contraseña">
              <Input
                type="password"
                placeholder="Solo si desea cambiarla"
              />
            </Form.Item>
          </div>

          <Form.Item style={{ marginTop: '2.5rem', marginBottom: 0 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={() => setEditModalOpen(false)} icon={<X size={16} />}>
                Cancelar
              </Button>
              <Button type="primary" htmlType="submit" loading={loading} icon={<Save size={16} />}>
                Guardar Cambios
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EmployeeManagement;
