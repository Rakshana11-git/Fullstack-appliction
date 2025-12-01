from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from.models import RegisterForm,FileUpload
# from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
def showdata(request):
    return HttpResponse("<h1>this is django project</h1>")
@csrf_exempt
def registerdata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        registernumber=data.get("registernumber")
        phone=data.get("phone")
        address=data.get("address")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registernumber=registernumber,
            phone=phone,
            address=address
        )
        return JsonResponse({"Message":"Registered Successfully"})
    return JsonResponse({"error":"only post method is allow"})

@csrf_exempt
def login(request):
    if request.method=="POST":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        password=data.get("password")
        user=RegisterForm.objects.filter(email=email,password=password)
        if user:
            return JsonResponse({"Message":"Login Sucessfully"})
        else:
            return JsonResponse({"Error":"Invalid Email/Password"})
    return JsonResponse({"error":"Only Post method is allow"})
@csrf_exempt
def File(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        document=request.FILES.get("document")
        image=request.FILES.get("image")
        medialink=request.POST.get("medialink")
        fileupload.objects.create(
            email=email,
            queries=queries,
            document=document,
            image=image,
            medialink=medialink
        )
        return JsonResponse({"Message":"file upload successfully"})
    return JsonResponse({"Error":"only post method is allow"})

@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=RegisterForm.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirmpassword":user.confirmpassword,
                "registernumber":user.registernumber,
                "phone":user.phone,
                "address":user.address
            })
            return JsonResponse({"data":data})
    return JsonResponse({"error":"get method"})

@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        users=RegisterForm.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"Message":"Removed successfully"})
        else:
            return JsonResponse({"Error":"Not Found"})
    return JsonResponse({"Error":"only delete method"})

@csrf_exempt
def updatedata(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        registernumber=data.get("registernumber"),
        phone=data.get("phone"),
        address=data.get("address")
        )
        return JsonResponse({"Message":"Update successfully"})
    return JsonResponse({"Error":"only PUT Method"})