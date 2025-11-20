import { supabase } from '../global/supabase'

export const getStudent = async () => {
  const { data, error } = await supabase
    .from('tbl_student')
    .select()
  return data
}

export const getProjectdetails = async (id) => {
  const { data: studentdata, error: studenterror } = await supabase
    .from('tbl_student')
    .select()
    .eq('id', id)
  const { data, error } = await supabase
    .from('tbl_document')
    .select()
    .eq('student_id', id)
  return { 'student': studentdata, 'project': data }
}


export const deleteproject = async (id) => {
  const { data, error } = await supabase
    .from('tbl_document')
    .delete()
    .eq('id', id)
  return data
}

export const insertStudent = async (contact) => {
  if (!contact) {
    alert("Please Fill The Contact...!!")
    return
  }
  if (contact.length != 10) {
    alert("Please fill correct contact number...!!")
    return
  }
  let newcontact = "+91 "+contact
  const { data: studentdata, error: studenterror } = await supabase
    .from('tbl_student')
    .select()
    .eq('student_contact', newcontact)
  if (studentdata.length > 0) {
    return studentdata
  } else {
    const { data, error } = await supabase
      .from('tbl_student')
      .insert({ student_contact: newcontact })
      .select()
    return data
  }
}

export const updateStudent = async (id, studentname) => {
  const { data, error } = await supabase
    .from('tbl_student')
    .update({ student_name: studentname })
    .eq('id', id)
  return data
}

export const insertProject = async (projectdata) => {
  if (projectdata['document_projectname'] == '' || projectdata['document_projectdescription'] == '' || projectdata['document_projectfile'] == '') {
    alert("Enter all data")
    return null;
  }
  const { data: bucketdata, error: bucketerror } = await supabase
    .storage
    .from('infohive')
    .upload(`public/${Date.now()}_${projectdata['document_projectfile']['name']}`, projectdata['document_projectfile'], {
      cacheControl: '3600',
      upsert: false
    })
  if (!bucketdata) return "Error"
  const { data: publicurl } = supabase
    .storage
    .from('infohive')
    .getPublicUrl(bucketdata.path)
  if (!publicurl) return "URL Error"
  const { data, error } = await supabase
    .from('tbl_document')
    .insert(
      {
        document_projectname: projectdata['document_projectname'],
        document_projectdescription: projectdata['document_projectdescription'],
        document_projectfile: publicurl['publicUrl'],
        student_id: projectdata['student_id'],
      }
    )
  alert("Document Added Sucessfully...")
  return true;
}

export const getFile = async (URLdata, Projectname) => {
  const filename = decodeURIComponent(URLdata.split('/').pop());
  const { data, error } = await supabase
    .storage
    .from('infohive')
    .download(`public/${filename}`)
  const link = document.createElement("a");
  link.href = URL.createObjectURL(data);
  link.download = Projectname;
  link.click();
  return true
}